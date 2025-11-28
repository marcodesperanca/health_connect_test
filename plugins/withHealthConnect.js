/**
 * Expo Config Plugin for Health Connect Integration
 *
 * This plugin modifies the AndroidManifest.xml to add:
 * - Health Connect permissions (read/write for various health data types)
 * - Intent filters for Health Connect permission rationale activity
 * - Required queries for Health Connect package visibility
 *
 * @author Health Connect Expo Team
 * @version 1.0.0
 */

const { withAndroidManifest, withMainActivity } = require("@expo/config-plugins");

/**
 * List of all Health Connect permissions this app will request
 */
const HEALTH_CONNECT_PERMISSIONS = [
  // Activity & Fitness
  "android.permission.health.READ_STEPS",
  "android.permission.health.WRITE_STEPS",
  "android.permission.health.READ_DISTANCE",
  "android.permission.health.WRITE_DISTANCE",
  "android.permission.health.READ_ACTIVE_CALORIES_BURNED",
  "android.permission.health.WRITE_ACTIVE_CALORIES_BURNED",
  "android.permission.health.READ_TOTAL_CALORIES_BURNED",
  "android.permission.health.WRITE_TOTAL_CALORIES_BURNED",
  "android.permission.health.READ_FLOORS_CLIMBED",
  "android.permission.health.WRITE_FLOORS_CLIMBED",
  "android.permission.health.READ_EXERCISE",
  "android.permission.health.WRITE_EXERCISE",

  // Body Measurements
  "android.permission.health.READ_WEIGHT",
  "android.permission.health.WRITE_WEIGHT",
  "android.permission.health.READ_HEIGHT",
  "android.permission.health.WRITE_HEIGHT",
  "android.permission.health.READ_BODY_FAT",
  "android.permission.health.WRITE_BODY_FAT",
  "android.permission.health.READ_BODY_WATER_MASS",
  "android.permission.health.WRITE_BODY_WATER_MASS",
  "android.permission.health.READ_BONE_MASS",
  "android.permission.health.WRITE_BONE_MASS",
  "android.permission.health.READ_LEAN_BODY_MASS",
  "android.permission.health.WRITE_LEAN_BODY_MASS",
  "android.permission.health.READ_BASAL_METABOLIC_RATE",
  "android.permission.health.WRITE_BASAL_METABOLIC_RATE",

  // Vitals
  "android.permission.health.READ_HEART_RATE",
  "android.permission.health.WRITE_HEART_RATE",
  "android.permission.health.READ_RESTING_HEART_RATE",
  "android.permission.health.WRITE_RESTING_HEART_RATE",
  "android.permission.health.READ_HEART_RATE_VARIABILITY",
  "android.permission.health.WRITE_HEART_RATE_VARIABILITY",
  "android.permission.health.READ_BLOOD_PRESSURE",
  "android.permission.health.WRITE_BLOOD_PRESSURE",
  "android.permission.health.READ_BLOOD_GLUCOSE",
  "android.permission.health.WRITE_BLOOD_GLUCOSE",
  "android.permission.health.READ_OXYGEN_SATURATION",
  "android.permission.health.WRITE_OXYGEN_SATURATION",
  "android.permission.health.READ_BODY_TEMPERATURE",
  "android.permission.health.WRITE_BODY_TEMPERATURE",
  "android.permission.health.READ_RESPIRATORY_RATE",
  "android.permission.health.WRITE_RESPIRATORY_RATE",

  // Sleep
  "android.permission.health.READ_SLEEP",
  "android.permission.health.WRITE_SLEEP",

  // Nutrition
  "android.permission.health.READ_NUTRITION",
  "android.permission.health.WRITE_NUTRITION",
  "android.permission.health.READ_HYDRATION",
  "android.permission.health.WRITE_HYDRATION",

  // Cycle Tracking
  "android.permission.health.READ_MENSTRUATION",
  "android.permission.health.WRITE_MENSTRUATION",
  "android.permission.health.READ_INTERMENSTRUAL_BLEEDING",
  "android.permission.health.WRITE_INTERMENSTRUAL_BLEEDING",
  "android.permission.health.READ_OVULATION_TEST",
  "android.permission.health.WRITE_OVULATION_TEST",
  "android.permission.health.READ_CERVICAL_MUCUS",
  "android.permission.health.WRITE_CERVICAL_MUCUS",
  "android.permission.health.READ_SEXUAL_ACTIVITY",
  "android.permission.health.WRITE_SEXUAL_ACTIVITY",

  // Other
  "android.permission.health.READ_POWER",
  "android.permission.health.WRITE_POWER",
  "android.permission.health.READ_SPEED",
  "android.permission.health.WRITE_SPEED",
  "android.permission.health.READ_VO2_MAX",
  "android.permission.health.WRITE_VO2_MAX",
];

/**
 * Adds Health Connect permissions and configuration to AndroidManifest.xml
 */
function addHealthConnectPermissions(androidManifest) {
  const { manifest } = androidManifest;

  // Ensure uses-permission array exists
  if (!manifest["uses-permission"]) {
    manifest["uses-permission"] = [];
  }

  // Add Health Connect permissions
  HEALTH_CONNECT_PERMISSIONS.forEach((permission) => {
    const exists = manifest["uses-permission"].some(
      (perm) => perm.$?.["android:name"] === permission
    );

    if (!exists) {
      manifest["uses-permission"].push({
        $: {
          "android:name": permission,
        },
      });
    }
  });

  // Add ACTIVITY_RECOGNITION permission (required for steps on older APIs)
  const activityRecognition = "android.permission.ACTIVITY_RECOGNITION";
  const activityRecognitionExists = manifest["uses-permission"].some(
    (perm) => perm.$?.["android:name"] === activityRecognition
  );
  if (!activityRecognitionExists) {
    manifest["uses-permission"].push({
      $: {
        "android:name": activityRecognition,
      },
    });
  }

  return androidManifest;
}

/**
 * Adds queries element for Health Connect package visibility
 */
function addHealthConnectQueries(androidManifest) {
  const { manifest } = androidManifest;

  // Ensure queries array exists
  if (!manifest.queries) {
    manifest.queries = [];
  }

  // Check if Health Connect query already exists
  const hasHealthConnectQuery = manifest.queries.some((query) => {
    return query.package?.some(
      (pkg) => pkg.$?.["android:name"] === "com.google.android.apps.healthdata"
    );
  });

  if (!hasHealthConnectQuery) {
    // Add queries for Health Connect
    manifest.queries.push({
      package: [
        {
          $: {
            "android:name": "com.google.android.apps.healthdata",
          },
        },
      ],
      intent: [
        {
          action: [
            {
              $: {
                "android:name": "androidx.health.ACTION_SHOW_PERMISSIONS_RATIONALE",
              },
            },
          ],
        },
      ],
    });
  }

  return androidManifest;
}

/**
 * Adds the permissions rationale activity to handle Health Connect permission UI
 */
function addPermissionRationaleActivity(androidManifest) {
  const { manifest } = androidManifest;

  // Find the application element
  const application = manifest.application?.[0];
  if (!application) {
    console.warn("No application element found in AndroidManifest.xml");
    return androidManifest;
  }

  // Ensure activity array exists
  if (!application.activity) {
    application.activity = [];
  }

  // Check if permission rationale activity already exists
  const activityExists = application.activity.some(
    (activity) =>
      activity.$?.["android:name"] === ".PermissionsRationaleActivity"
  );

  if (!activityExists) {
    // Add the permissions rationale activity
    application.activity.push({
      $: {
        "android:name": ".PermissionsRationaleActivity",
        "android:exported": "true",
      },
      "intent-filter": [
        {
          action: [
            {
              $: {
                "android:name": "androidx.health.ACTION_SHOW_PERMISSIONS_RATIONALE",
              },
            },
          ],
        },
      ],
    });
  }

  // Also add the VIEW_PERMISSION_USAGE intent filter to MainActivity
  const mainActivity = application.activity.find(
    (activity) =>
      activity.$?.["android:name"] === ".MainActivity" ||
      activity.$?.["android:name"]?.includes("MainActivity")
  );

  if (mainActivity) {
    if (!mainActivity["intent-filter"]) {
      mainActivity["intent-filter"] = [];
    }

    // Check if the intent filter already exists
    const hasPermissionUsageFilter = mainActivity["intent-filter"].some(
      (filter) =>
        filter.action?.some(
          (action) =>
            action.$?.["android:name"] ===
            "android.intent.action.VIEW_PERMISSION_USAGE"
        )
    );

    if (!hasPermissionUsageFilter) {
      mainActivity["intent-filter"].push({
        action: [
          {
            $: {
              "android:name": "android.intent.action.VIEW_PERMISSION_USAGE",
            },
          },
        ],
        category: [
          {
            $: {
              "android:name": "android.intent.category.HEALTH_PERMISSIONS",
            },
          },
        ],
      });
    }
  }

  return androidManifest;
}

/**
 * Main plugin function
 */
const withHealthConnect = (config) => {
  // Modify AndroidManifest.xml
  config = withAndroidManifest(config, async (config) => {
    let androidManifest = config.modResults;

    // Add all Health Connect configurations
    androidManifest = addHealthConnectPermissions(androidManifest);
    androidManifest = addHealthConnectQueries(androidManifest);
    androidManifest = addPermissionRationaleActivity(androidManifest);

    config.modResults = androidManifest;
    return config;
  });

  return config;
};

module.exports = withHealthConnect;


