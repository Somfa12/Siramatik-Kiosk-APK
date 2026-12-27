package com.siramatik.kiosk;

import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.hardware.usb.*;
import android.os.Handler;
import android.os.Looper;
import android.util.Base64;
import android.webkit.JavascriptInterface;

import java.io.ByteArrayOutputStream;

public class Yazici {
    Context c;
    Yazici(Context c) { this.c = c; }

    private final ByteArrayOutputStream birikim = new ByteArrayOutputStream();
    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable gonder = this::gonder;

    @JavascriptInterface
    public String yaz(String b64) {
        try {
            byte[] parca = Base64.decode(b64, Base64.DEFAULT);
            synchronized (birikim) {
                birikim.write(parca, 0, parca.length);
            }
            handler.removeCallbacks(gonder);
            handler.postDelayed(gonder, 1500);
            return "ok";
        } catch (Exception e) {
            return "hata: " + e.getMessage();
        }
    }

    private void gonder() {
        byte[] veri;
        synchronized (birikim) {
            veri = birikim.toByteArray();
            birikim.reset();
        }
        if (veri.length == 0) return;

        byte[] yeni = new byte[veri.length + 7];
        yeni[0] = 27;
        yeni[1] = 64;
        System.arraycopy(veri, 0, yeni, 2, veri.length);
        yeni[veri.length + 2] = 10;
        yeni[veri.length + 3] = 10;
        yeni[veri.length + 4] = 29;
        yeni[veri.length + 5] = 86;
        yeni[veri.length + 6] = 66;

        try {
            UsbManager m = (UsbManager) c.getSystemService(Context.USB_SERVICE);
            for (int tur = 0; tur < 2; tur++)
            for (UsbDevice d : m.getDeviceList().values())
            for (int i = 0; i < d.getInterfaceCount(); i++) {
                UsbInterface a = d.getInterface(i);
                if ((tur == 0) != (a.getInterfaceClass() == 7)) continue;
                for (int e = 0; e < a.getEndpointCount(); e++) {
                    UsbEndpoint ep = a.getEndpoint(e);
                    if (ep.getType() != UsbConstants.USB_ENDPOINT_XFER_BULK) continue;
                    if (ep.getDirection() != UsbConstants.USB_DIR_OUT) continue;
                    if (!m.hasPermission(d)) {
                        PendingIntent pi = PendingIntent.getBroadcast(c, 0,
                            new Intent("com.siramatik.USB_IZIN"),
                            PendingIntent.FLAG_IMMUTABLE);
                        m.requestPermission(d, pi);
                        return;
                    }
                    UsbDeviceConnection bag = m.openDevice(d);
                    if (bag == null) continue;
                    if (bag.claimInterface(a, true)) {
                        bag.setInterface(a);
                        int g = 0;
                        while (g < yeni.length) {
                            int n = Math.min(512, yeni.length - g);
                            int r = bag.bulkTransfer(ep, yeni, g, n, 5000);
                            if (r <= 0) break;
                            g += r;
                        }
                        bag.releaseInterface(a);
                    }
                    bag.close();
                    return;
                }
            }
        } catch (Exception ignored) {}
    }
}
