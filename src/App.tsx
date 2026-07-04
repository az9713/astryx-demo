// Astryx showcase — analytics dashboard.
// DEMO 1 (live): the theme buttons in the header swap the whole surface's
// look — every component reskins from one shared token source, no component
// code changes. DEMO 2 (dark toggle): one `mode` prop re-themes light/dark.
import {useState} from 'react';
import {Theme} from '@astryxdesign/core';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {butterTheme} from '@astryxdesign/theme-butter';
import {y2kTheme} from '@astryxdesign/theme-y2k';
import {HStack, VStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Icon} from '@astryxdesign/core/Icon';
import {SunIcon, MoonIcon} from '@heroicons/react/24/outline';
import DashboardTemplate from './DashboardTemplate';

// The whole of "Demo 1": three themes, swapped by name. Add more by installing
// @astryxdesign/theme-{chocolate,gothic,matcha,stone} and adding a line here.
const THEMES = {Neutral: neutralTheme, Butter: butterTheme, Y2K: y2kTheme};

export default function App() {
  const [themeName, setThemeName] = useState<keyof typeof THEMES>('Neutral');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  // Demo 2: Raw = the stock Astryx template; Refined = after the astryx-max pass.
  const [refined, setRefined] = useState(true);

  return (
    <Theme theme={THEMES[themeName]} mode={mode}>
      <Layout
        height="auto"
        content={
          <LayoutContent padding={6}>
            <VStack gap={6}>
              <HStack hAlign="between" vAlign="center">
                <HStack gap={3} vAlign="center">
                  <Heading level={2}>Acme Analytics</Heading>
                  <Badge label="Astryx" />
                </HStack>
                <HStack gap={2} vAlign="center">
                  {/* Demo 1: click to reskin the entire dashboard live */}
                  {(Object.keys(THEMES) as Array<keyof typeof THEMES>).map(
                    name => (
                      <Button
                        key={name}
                        label={name}
                        size="sm"
                        variant={name === themeName ? 'primary' : 'secondary'}
                        onClick={() => setThemeName(name)}
                      />
                    ),
                  )}
                  {/* Demo 2: swap the stock template for the astryx-max pass */}
                  <Button
                    label={refined ? 'Refined' : 'Raw'}
                    variant={refined ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setRefined(!refined)}
                  />
                  {/* Demo of dark mode: one prop flips the whole surface */}
                  <Button
                    label={mode === 'light' ? 'Dark' : 'Light'}
                    variant="secondary"
                    size="sm"
                    icon={
                      <Icon
                        icon={mode === 'light' ? MoonIcon : SunIcon}
                        size="sm"
                      />
                    }
                    onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
                  />
                </HStack>
              </HStack>
              <Text type="supporting" color="secondary">
                Theme buttons reskin (Demo 1) · Raw↔Refined is the astryx-max
                pass (Demo 2) · Dark flips the mode
              </Text>
              <DashboardTemplate refined={refined} />
            </VStack>
          </LayoutContent>
        }
      />
    </Theme>
  );
}
