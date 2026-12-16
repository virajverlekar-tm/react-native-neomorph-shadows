import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ShadowLayerType } from './types';
import { toBoxShadow } from './boxShadow';

/*
 * Draws an inset shadow as a single View with `boxShadow`. Parent containers already clip
 * (overflow: hidden) and paint the background.
 */
export default class InnerShadowLayer extends React.PureComponent {
  render() {
    const { width = 0, height = 0, borderRadius } = this.props;
    return (
      <View
        pointerEvents="none"
        style={[
          styles.layer,
          { width, height, borderRadius, boxShadow: toBoxShadow(this.props, true) },
        ]}
      />
    );
  }
}

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});

InnerShadowLayer.propTypes = ShadowLayerType;
