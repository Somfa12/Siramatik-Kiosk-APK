package com.siramatik.kiosk;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.res.AssetManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.system.Os;
import android.text.InputType;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JsPromptResult;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

public class MainActivity extends Activity {

    static {
        System.loadLibrary("native-lib");
        System.loadLibrary("node");
    }

    public native int startNodeWithArguments(String[] arguments);

    private WebView webView;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private boolean pageLoaded = false;
    private static boolean nodeStarted = false;

    private static final String KIOSK_URL = "http://127.0.0.1:3000/";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideSystemBars();

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        webView.addJavascriptInterface(new Yazici(this), "AndroidYazici");
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                if (url.startsWith(KIOSK_URL)) {
                    pageLoaded = true;
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request,
                                        WebResourceError error) {
                if (request.isForMainFrame()) {
                    pageLoaded = false;
                    handler.postDelayed(() -> webView.loadUrl(KIOSK_URL), 1500);
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsPrompt(WebView view, String url, String message,
                                      String defaultValue, JsPromptResult result) {
                EditText input = new EditText(MainActivity.this);
                input.setInputType(InputType.TYPE_CLASS_NUMBER);
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle(message)
                        .setView(input)
                        .setPositiveButton("Tamam", (d, w) ->
                                result.confirm(input.getText().toString()))
                        .setNegativeButton("Vazgeç", (d, w) -> result.cancel())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onJsAlert(WebView view, String url, String message,
                                     JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton("Tamam", (d, w) -> result.confirm())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onJsConfirm(WebView view, String url, String message,
                                       JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton("Evet", (d, w) -> result.confirm())
                        .setNegativeButton("Hayır", (d, w) -> result.cancel())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }
        });

        webView.loadDataWithBaseURL(null,
                "<html><body style='background:#111;color:#fff;font-family:sans-serif;" +
                "display:flex;align-items:center;justify-content:center;height:100vh;margin:0'>" +
                "<h2>Sıramatik Kiosk başlatılıyor...</h2></body></html>",
                "text/html", "UTF-8", null);

        startServer();
        handler.postDelayed(() -> webView.loadUrl(KIOSK_URL), 2500);
    }

    private void startServer() {
        if (nodeStarted) return;
        nodeStarted = true;

        new Thread(() -> {
            try {
                String nodeDir = getFilesDir().getAbsolutePath() + "/nodejs-project";
                copyAssetFolder(getAssets(), "nodejs-project", nodeDir);

                Os.setenv("HOME", getFilesDir().getAbsolutePath(), true);
                Os.setenv("PORT", "3000", true);
                Os.setenv("NODE_ENV", "production", true);

                startNodeWithArguments(new String[]{
                        "node",
                        nodeDir + "/server.js"
                });
            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();
    }

    private void copyAssetFolder(AssetManager assets, String src, String dst) throws Exception {
        String[] files = assets.list(src);
        File dir = new File(dst);
        if (!dir.exists()) dir.mkdirs();

        if (files == null || files.length == 0) {
            copyAssetFile(assets, src, dst);
            return;
        }

        for (String file : files) {
            String srcPath = src + "/" + file;
            String dstPath = dst + "/" + file;
            String[] sub = assets.list(srcPath);
            if (sub != null && sub.length > 0) {
                copyAssetFolder(assets, srcPath, dstPath);
            } else {
                if (file.equals("server.js") || !new File(dstPath).exists()) {
                    copyAssetFile(assets, srcPath, dstPath);
                }
            }
        }
    }

    private void copyAssetFile(AssetManager assets, String src, String dst) throws Exception {
        try (InputStream in = assets.open(src);
             OutputStream out = new FileOutputStream(dst)) {
            byte[] buffer = new byte[8192];
            int len;
            while ((len = in.read(buffer)) > 0) {
                out.write(buffer, 0, len);
            }
        }
    }

    private void hideSystemBars() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    @Override
    public void onBackPressed() {
        // Kioskta geri tuşu çalışmasın
    }
}
