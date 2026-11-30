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
 private boolean english=false;
 private String tr(String ms,String en){return english?en:ms;}
 private int dp(float v){return (int)(v*getResources().getDisplayMetrics().density+.5f);}
 private GradientDrawable bg(int color,int radius){GradientDrawable d=new GradientDrawable();d.setColor(color);d.setCornerRadius(dp(radius));return d;}
 private TextView text(String value,int sp,int color,boolean bold){TextView t=new TextView(this);t.setText(value);t.setTextSize(sp);t.setTextColor(color);t.setGravity(Gravity.CENTER);if(bold)t.setTypeface(Typeface.DEFAULT,Typeface.BOLD);return t;}
 @Override public void onCreate(Bundle state){super.onCreate(state);english=getPreferences(MODE_PRIVATE).getBoolean("english",false);render();}
 private void render(){
  getWindow().setStatusBarColor(Color.rgb(252,238,249));getWindow().setNavigationBarColor(Color.rgb(252,238,249));
  ScrollView scroll=new ScrollView(this);scroll.setFillViewport(true);
  LinearLayout root=new LinearLayout(this);root.setOrientation(LinearLayout.VERTICAL);root.setGravity(Gravity.CENTER);root.setPadding(dp(24),dp(32),dp(24),dp(32));root.setBackground(new GradientDrawable(GradientDrawable.Orientation.TL_BR,new int[]{0xffffe3ef,0xfff7eaff,0xffe2e5ff}));
  ImageView icon=new ImageView(this);icon.setImageResource(my.edu.myplanner.di.R.drawable.ic_planner);icon.setContentDescription("Logo My Planner");root.addView(icon,new LinearLayout.LayoutParams(dp(108),dp(108)));
  TextView title=text("My Planner DI",32,0xff542763,true);title.setPadding(0,dp(20),0,dp(8));root.addView(title);
  LinearLayout languages=new LinearLayout(this);languages.setGravity(Gravity.CENTER);for(boolean en:new boolean[]{false,true}){Button toggle=new Button(this);toggle.setText(en?"EN":"BM");toggle.setAllCaps(false);toggle.setTextColor(en==english?Color.WHITE:0xff71417c);toggle.setBackground(bg(en==english?0xff8c469e:0xfff0e0f7,12));LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(dp(64),dp(42));lp.setMargins(dp(4),dp(12),dp(4),dp(12));languages.addView(toggle,lp);toggle.setOnClickListener(v->{english=en;getPreferences(MODE_PRIVATE).edit().putBoolean("english",english).apply();render();});}root.addView(languages);
  TextView subtitle=text(tr("Studio Pembelajaran Terbeza","Differentiated Instruction Studio"),17,0xff795b86,false);root.addView(subtitle);
  TextView description=text(tr("Tahun 1–6 · Semua subjek\nRPH 5 hari, diagnostik, Reteach & Enrich","Years 1–6 · All subjects\n5-day plans, assessments, Reteach & Enrich"),14,0xff674873,false);description.setPadding(0,dp(20),0,dp(24));root.addView(description);
  Button login=new Button(this);login.setText(tr("Log masuk guru","Teacher login"));login.setAllCaps(false);login.setTextSize(17);login.setTextColor(Color.WHITE);login.setBackground(bg(0xff8c469e,16));login.setOnClickListener(v->open(BASE+"teacher.html?lang="+(english?"en":"ms")));root.addView(login,new LinearLayout.LayoutParams(-1,dp(56)));
  TextView note=text(tr("Pengesahan melalui pelayar selamat.\nGunakan pelayar yang sama untuk rekod lama.","Secure browser sign-in.\nUse the same browser for existing records."),12,0xff745d80,false);note.setPadding(0,dp(18),0,0);root.addView(note);
  scroll.addView(root,new ScrollView.LayoutParams(-1,-1));setContentView(scroll);
 }
 private void open(String url){Uri uri=Uri.parse(url);try{new CustomTabsIntent.Builder().setShowTitle(true).build().launchUrl(this,uri);}catch(ActivityNotFoundException e){try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}catch(ActivityNotFoundException ex){Toast.makeText(this,tr("Pasang pelayar Android terlebih dahulu.","Install an Android browser first."),Toast.LENGTH_LONG).show();}}}
}
