package com.siramatik.kiosk;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.hardware.usb.*;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import java.util.HashMap;
public class Yazici {
 private final Context ctx;
 public Yazici(Context c){ctx=c;}
 @JavascriptInterface
 public String yaz(String b64){
  try{
   UsbManager m=(UsbManager)ctx.getSystemService(Context.USB_SERVICE);
   HashMap<String,UsbDevice> liste=m.getDeviceList();
   for(UsbDevice d:liste.values()){
    for(int i=0;i<d.getInterfaceCount();i++){
     UsbInterface arayuz=d.getInterface(i);
     for(int e=0;e<arayuz.getEndpointCount();e++){
      UsbEndpoint ep=arayuz.getEndpoint(e);
      if(ep.getType()==UsbConstants.USB_ENDPOINT_XFER_BULK&&ep.getDirection()==UsbConstants.USB_DIR_OUT){
       if(!m.hasPermission(d)){
        PendingIntent pi=PendingIntent.getBroadcast(ctx,0,new Intent("com.siramatik.kiosk.USB_IZIN"),PendingIntent.FLAG_IMMUTABLE);
        m.requestPermission(d,pi);
        return "izin istendi, tekrar dene";
       }
       UsbDeviceConnection bag=m.openDevice(d);
       if(bag==null)return "acılamadı";
       bag.claimInterface(arayuz,true);
       byte[] veri=Base64.decode(b64,Base64.DEFAULT);
       int gonderilen=0;
       while(gonderilen<veri.length){
        int boy=Math.min(16384,veri.length-gonderilen);
        byte[] parca=new byte[boy];
        System.arraycopy(veri,gonderilen,parca,0,boy);
        int sonuc=bag.bulkTransfer(ep,parca,boy,5000);
        if(sonuc<0){bag.close();return "gonderim hatası";}
        gonderilen+=sonuc;
       }
       bag.releaseInterface(arayuz);
       bag.close();
       return "ok";
      }
     }
    }
   }
   return "yazıcı bulunamadı";
  }catch(Exception ex){return "hata: "+ex.getMessage();}
 }
}
