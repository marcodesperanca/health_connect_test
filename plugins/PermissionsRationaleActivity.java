/**
 * PermissionsRationaleActivity
 * 
 * This Activity is required by Health Connect to show the permission rationale
 * to users. It handles the ACTION_SHOW_PERMISSIONS_RATIONALE intent.
 * 
 * Note: This file will be automatically copied to the android folder during prebuild.
 * It should be placed in: android/app/src/main/java/com/healthconnect/expo/
 */

package com.healthconnect.expo;

import android.os.Bundle;
import android.content.Intent;
import androidx.appcompat.app.AppCompatActivity;

/**
 * Activity to display the permissions rationale for Health Connect.
 * This is launched when Health Connect wants to show why the app
 * needs access to health data.
 */
public class PermissionsRationaleActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        // Simply launch the main activity when the rationale is requested
        // The main app will handle showing appropriate permission UI
        Intent intent = new Intent(this, MainActivity.class);
        intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        startActivity(intent);
        finish();
    }
}


