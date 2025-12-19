/**
 * Expo Config Plugin for Health Connect Integration
 * Simplified version for EAS Build compatibility
 */

const { withAndroidManifest } = require("@expo/config-plugins");

/**
 * Health Connect permissions this app will request
 */
const HEALTH_CONNECT_PERMISSIONS = [
  // Activity & Fitness
  "android.permission.health.READ_STEPS",
  "android.permission.health.READ_DISTANCE",
  "android.permission.health.READ_ACTIVE_CALORIES_BURNED",
  "android.permission.health.READ_TOTAL_CALORIES_BURNED",
  "android.permission.health.READ_EXERCISE",
  // Body Measurements
  "android.permission.health.READ_WEIGHT",
  "android.permission.health.READ_HEIGHT",
  // Vitals
  "android.permission.health.READ_HEART_RATE",
  "android.permission.health.READ_RESTING_HEART_RATE",
  "android.permission.health.READ_BLOOD_PRESSURE",
  "android.permission.health.READ_OXYGEN_SATURATION",
  // Sleep
  "android.permission.health.READ_SLEEP",
  // Nutrition
  "android.permission.health.READ_NUTRITION",
  "android.permission.health.READ_HYDRATION",
];

/**
 * Main plugin function
 */
const withHealthConnect = (config) => {
  return withAndroidManifest(config, async (config) => {
    const androidManifest = config.modResults;
    const manifest = androidManifest.manifest;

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
          $: { "android:name": permission },
        });
      }
    });

    // Add ACTIVITY_RECOGNITION permission
    const activityRecognition = "android.permission.ACTIVITY_RECOGNITION";
    const hasActivityRecognition = manifest["uses-permission"].some(
      (perm) => perm.$?.["android:name"] === activityRecognition
    );
    if (!hasActivityRecognition) {
      manifest["uses-permission"].push({
        $: { "android:name": activityRecognition },
      });
    }

    // Add queries for Health Connect package visibility
    if (!manifest.queries) {
      manifest.queries = [];
    }

    const hasHealthConnectQuery = manifest.queries.some((query) => {
      return query.package?.some(
        (pkg) => pkg.$?.["android:name"] === "com.google.android.apps.healthdata"
      );
    });

    if (!hasHealthConnectQuery) {
      manifest.queries.push({
        package: [{ $: { "android:name": "com.google.android.apps.healthdata" } }],
        intent: [
          {
            action: [
              { $: { "android:name": "androidx.health.ACTION_SHOW_PERMISSIONS_RATIONALE" } },
            ],
          },
        ],
      });
    }

    // Add intent filter to MainActivity for Health Connect
    const application = manifest.application?.[0];
    if (application?.activity) {
      const mainActivity = application.activity.find(
        (activity) => activity.$?.["android:name"] === ".MainActivity"
      );

      if (mainActivity) {
        if (!mainActivity["intent-filter"]) {
          mainActivity["intent-filter"] = [];
        }

        const hasPermissionUsageFilter = mainActivity["intent-filter"].some(
          (filter) =>
            filter.action?.some(
              (action) =>
                action.$?.["android:name"] === "android.intent.action.VIEW_PERMISSION_USAGE"
            )
        );

        if (!hasPermissionUsageFilter) {
          mainActivity["intent-filter"].push({
            action: [{ $: { "android:name": "android.intent.action.VIEW_PERMISSION_USAGE" } }],
            category: [{ $: { "android:name": "android.intent.category.HEALTH_PERMISSIONS" } }],
          });
        }
      }
    }

    config.modResults = androidManifest;
    return config;
  });
};

module.exports = withHealthConnect;
