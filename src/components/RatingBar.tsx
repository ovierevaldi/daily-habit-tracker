import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ratingColors } from '../theme';
import type { Rating } from '../types';

/** Progress bar bertumpuk: Baik / Netral / Buruk dalam persen. */
export function RatingBar({ percent, height = 8 }: { percent: Record<Rating, number>; height?: number }) {
  const order: Rating[] = ['baik', 'netral', 'buruk'];
  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      {order.map((r) =>
        percent[r] > 0 ? (
          <View key={r} style={{ width: `${percent[r]}%`, backgroundColor: ratingColors[r].solid }} />
        ) : null,
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', overflow: 'hidden', backgroundColor: '#DAE5E1' },
});
