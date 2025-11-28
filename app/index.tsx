/**
 * Home Screen
 * Main dashboard showing health data from Health Connect
 */

import React, { useCallback } from 'react';
import { View, StyleSheet, RefreshControl, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  Header,
  HealthSummary,
  PermissionRequest,
  LoadingState,
} from '../src/components';
import { useHealthConnect } from '../src/hooks/useHealthConnect';
import { COLORS } from '../src/constants/theme';

export default function HomeScreen() {
  const {
    isAvailable,
    isInitialized,
    permissionsGranted,
    isLoading,
    error,
    summary,
    requestPermissions,
    openHealthConnectSettings,
    refreshData,
  } = useHealthConnect();

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    await refreshData();
  }, [refreshData]);

  // Handle settings navigation
  const handleOpenSettings = useCallback(() => {
    router.push('/settings');
  }, []);

  // Show loading state during initialization
  if (!isInitialized && isLoading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <LoadingState message="A inicializar Health Connect..." />
      </SafeAreaView>
    );
  }

  // Show permission request if not granted
  if (!permissionsGranted) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <PermissionRequest
          isAvailable={isAvailable}
          isLoading={isLoading}
          error={error}
          onRequestPermissions={requestPermissions}
          onOpenSettings={openHealthConnectSettings}
        />
      </SafeAreaView>
    );
  }

  // Show loading state while fetching data
  if (isLoading && !summary) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <Header
          onRefresh={handleRefresh}
          onSettings={handleOpenSettings}
          isLoading={isLoading}
        />
        <LoadingState message="A carregar dados de saúde..." />
      </SafeAreaView>
    );
  }

  // Main dashboard view
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        onRefresh={handleRefresh}
        onSettings={handleOpenSettings}
        isLoading={isLoading}
      />

      {summary ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={handleRefresh}
              tintColor={COLORS.accent.heart}
              colors={[COLORS.accent.heart]}
              progressBackgroundColor={COLORS.background.secondary}
            />
          }
        >
          <HealthSummary summary={summary} />
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <LoadingState message="Sem dados disponíveis" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});


