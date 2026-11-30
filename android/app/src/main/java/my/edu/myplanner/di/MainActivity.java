package my.edu.myplanner.di;
import android.app.Activity;
import android.os.Bundle;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;
import androidx.browser.customtabs.CustomTabsIntent;

public final class MainActivity extends Activity {
 private static final String BASE="https://my-planner-32z.pages.dev/";
 private int dp(float v){return (int)(v*getResources().getDisplayMetrics().density+.5f);}
 private GradientDrawable bg(int color,int radius){GradientDrawable d=new GradientDrawable();d.setColor(color);d.setCornerRadius(dp(radius));return d;}
 private TextView text(String value,int sp,int color,boolean bold){TextView t=new TextView(this);t.setText(value);t.setTextSize(sp);t.setTextColor(color);t.setGravity(Gravity.CENTER);if(bold)t.setTypeface(Typeface.DEFAULT,Typeface.BOLD);return t;}
 @Override public void onCreate(Bundle state){super.onCreate(state);
  getWindow().setStatusBarColor(Color.rgb(252,238,249));getWindow().setNavigationBarColor(Color.rgb(252,238,249));
  ScrollView scroll=new ScrollView(this);scroll.setFillViewport(true);
  LinearLayout root=new LinearLayout(this);root.setOrientation(LinearLayout.VERTICAL);root.setGravity(Gravity.CENTER);root.setPadding(dp(24),dp(32),dp(24),dp(32));root.setBackground(new GradientDrawable(GradientDrawable.Orientation.TL_BR,new int[]{0xffffe3ef,0xfff7eaff,0xffe2e5ff}));
  ImageView icon=new ImageView(this);icon.setImageResource(my.edu.myplanner.di.R.drawable.ic_planner);icon.setContentDescription("Logo My Planner");root.addView(icon,new LinearLayout.LayoutParams(dp(108),dp(108)));
  TextView title=text("My Planner DI",32,0xff542763,true);title.setPadding(0,dp(20),0,dp(8));root.addView(title);
  TextView subtitle=text("Studio Pembelajaran Terbeza",17,0xff795b86,false);root.addView(subtitle);
  TextView description=text("Tahun 1–6 · Semua subjek\nRPH 5 hari, diagnostik, Reteach & Enrich",14,0xff674873,false);description.setPadding(0,dp(20),0,dp(24));root.addView(description);
  Button login=new Button(this);login.setText("Log masuk guru");login.setAllCaps(false);login.setTextSize(17);login.setTextColor(Color.WHITE);login.setBackground(bg(0xff8c469e,16));login.setOnClickListener(v->open(BASE+"teacher.html"));root.addView(login,new LinearLayout.LayoutParams(-1,dp(56)));
  TextView note=text("Pengesahan melalui pelayar selamat.\nGunakan pelayar yang sama untuk rekod lama.",12,0xff745d80,false);note.setPadding(0,dp(18),0,0);root.addView(note);
  scroll.addView(root,new ScrollView.LayoutParams(-1,-1));setContentView(scroll);
 }
 private void open(String url){Uri uri=Uri.parse(url);try{new CustomTabsIntent.Builder().setShowTitle(true).build().launchUrl(this,uri);}catch(ActivityNotFoundException e){try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}catch(ActivityNotFoundException ex){Toast.makeText(this,"Pasang pelayar Android terlebih dahulu.",Toast.LENGTH_LONG).show();}}}
}
