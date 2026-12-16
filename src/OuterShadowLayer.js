import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ShadowLayerType } from './types';
import { toBoxShadow } from './boxShadow';

/* Draws an outer (drop) shadow behind the component as a single View with `boxShadow`. */
export default class OuterShadowLayer extends React.PureComponent {
  render() {
    const { width = 0, height = 0, borderRadius, backgroundColor } = this.props;
    return (
      <View
        pointerEvents="none"
        style={[
          styles.layer,
          {
            width,
            height,
            borderRadius,
            backgroundColor,
            boxShadow: toBoxShadow(this.props, false),
          },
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

OuterShadowLayer.propTypes = ShadowLayerType;
