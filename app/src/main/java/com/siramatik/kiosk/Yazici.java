package com.siramatik.kiosk;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.hardware.usb.*;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import java.util.HashMap;
public class Yazici{
 Context c; Yazici(Context c){this.c=c;}
 @JavascriptInterface public String yaz(String b64){
  try{
   UsbManager m=(UsbManager)c.getSystemService(Context.USB_SERVICE);
   byte[] veri=Base64.decode(b64,Base64.DEFAULT);
  byte[] yeni=new byte[veri.length+6];yeni[0]=27;yeni[1]=64;yeni[2]=28;yeni[3]=46;yeni[4]=27;yeni[5]=83;System.arraycopy(veri,0,yeni,6,veri.length);veri=yeni; 
   {byte[] t=new byte[149];t[0]=27;t[1]=64;t[2]=84;t[3]=69;t[4]=83;t[5]=84;t[6]=10;t[7]=29;t[8]=118;t[9]=48;t[10]=0;t[11]=8;t[12]=0;t[13]=16;t[14]=0;for(int i=15;i<143;i++)t[i]=(byte)255;t[143]=10;t[144]=10;t[145]=29;t[146]=86;t[147]=66;t[148]=0;veri=t;}
   String bilgi="";
   for(int tur=0;tur<2;tur++)
   for(UsbDevice d:m.getDeviceList().values())
   for(int i=0;i<d.getInterfaceCount();i++){
    UsbInterface a=d.getInterface(i);
    if((tur==0)!=(a.getInterfaceClass()==7))continue;
    for(int e=0;e<a.getEndpointCount();e++){
     UsbEndpoint ep=a.getEndpoint(e);
     if(ep.getType()!=UsbConstants.USB_ENDPOINT_XFER_BULK||ep.getDirection()!=UsbConstants.USB_DIR_OUT)continue;
     if(!m.hasPermission(d)){
      PendingIntent pi=PendingIntent.getBroadcast(c,0,new Intent("com.siramatik.USB"),PendingIntent.FLAG_IMMUTABLE);
      m.requestPermission(d,pi);
      return "izin istendi, tekrar dene";
     }
     UsbDeviceConnection bag=m.openDevice(d);
     if(bag==null){bilgi+=" acilamadi";continue;}
     boolean sahip=bag.claimInterface(a,true);
     int g=0,sonuc=0;
     if(sahip){
      bag.setInterface(a);
      while(g<veri.length){
       int boy=Math.min(512,veri.length-g);
       byte[] p=new byte[boy];
       System.arraycopy(veri,g,p,0,boy);
       sonuc=bag.bulkTransfer(ep,p,boy,5000);
       if(sonuc<0)break;
       g+=sonuc;
      }
     }
     bilgi+=" [vid="+d.getVendorId()+" pid="+d.getProductId()+" sinif="+a.getInterfaceClass()+"/"+a.getInterfaceSubclass()+" ep="+ep.getAddress()+" sahip="+sahip+" giden="+g+"/"+veri.length+"]";
     try{bag.releaseInterface(a);}catch(Exception ex){}
     bag.close();
     if(g>=veri.length)return "ok";
    }
   }
   return "gonderim hatasi"+bilgi;
  }catch(Exception ex){return "hata: "+ex.getMessage();}
 }
}
