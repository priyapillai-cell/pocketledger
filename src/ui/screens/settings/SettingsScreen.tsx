import Constants from 'expo-constants';
import { ScrollView, StyleSheet } from 'react-native';

import { t } from '@/i18n';

import { AppText } from '../../components/AppText';
import { Card, SectionTitle } from '../../components/FormField';
import { useTheme } from '../../theme/ThemeProvider';

export function SettingsScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
    >
      <SectionTitle>{t('settings.about')}</SectionTitle>
      <Card style={styles.about}>
        <AppText variant="body">{t('app.name')}</AppText>
        <AppText variant="caption" color="textSecondary">
          {t('settings.version', { version: Constants.expoConfig?.version ?? '1.0.0' })}
        </AppText>
        <AppText variant="caption" color="textSecondary">
          {t('settings.privacy')}
        </AppText>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 48 },
  about: { marginHorizontal: 16, padding: 16, gap: 4 },
});
