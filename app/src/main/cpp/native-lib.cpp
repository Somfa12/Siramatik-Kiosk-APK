#include <jni.h>
#include <string>
#include <cstdlib>
#include <pthread.h>
#include <unistd.h>
#include <android/log.h>
#include "node/node.h"

#define LOG_TAG "SiramatikKioskNode"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)

int pipe_stdout[2];
int pipe_stderr[2];
pthread_t thread_stdout;
pthread_t thread_stderr;

void *thread_stderr_func(void *) {
    ssize_t redirect_size;
    char buf[2048];
    while ((redirect_size = read(pipe_stderr[0], buf, sizeof buf - 1)) > 0) {
        if (buf[redirect_size - 1] == '\n') --redirect_size;
        buf[redirect_size] = 0;
        __android_log_write(ANDROID_LOG_ERROR, LOG_TAG, buf);
    }
    return nullptr;
}

void *thread_stdout_func(void *) {
    ssize_t redirect_size;
    char buf[2048];
    while ((redirect_size = read(pipe_stdout[0], buf, sizeof buf - 1)) > 0) {
        if (buf[redirect_size - 1] == '\n') --redirect_size;
        buf[redirect_size] = 0;
        __android_log_write(ANDROID_LOG_INFO, LOG_TAG, buf);
    }
    return nullptr;
}

int start_redirecting_stdout_stderr() {
    setvbuf(stdout, nullptr, _IOLBF, 0);
    setvbuf(stderr, nullptr, _IONBF, 0);

    pipe(pipe_stdout);
    dup2(pipe_stdout[1], STDOUT_FILENO);

    pipe(pipe_stderr);
    dup2(pipe_stderr[1], STDERR_FILENO);

    if (pthread_create(&thread_stdout, nullptr, thread_stdout_func, nullptr) == 0) {
        pthread_detach(thread_stdout);
    }
    if (pthread_create(&thread_stderr, nullptr, thread_stderr_func, nullptr) == 0) {
        pthread_detach(thread_stderr);
    }
    return 0;
}

extern "C" JNIEXPORT jint JNICALL
Java_com_siramatik_kiosk_MainActivity_startNodeWithArguments(
        JNIEnv *env,
        jobject /* this */,
        jobjectArray arguments) {

    int argument_count = env->GetArrayLength(arguments);
    char **argv = new char *[argument_count];

    for (int i = 0; i < argument_count; i++) {
        auto argument = (jstring) env->GetObjectArrayElement(arguments, i);
        const char *raw_argument = env->GetStringUTFChars(argument, nullptr);
        argv[i] = strdup(raw_argument);
        env->ReleaseStringUTFChars(argument, raw_argument);
    }

    start_redirecting_stdout_stderr();

    int exit_code = node::Start(argument_count, argv);

    for (int i = 0; i < argument_count; i++) {
        free(argv[i]);
    }
    delete[] argv;

    LOGI("Node exited with code %d", exit_code);
    return exit_code;
}
