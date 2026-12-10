import { processColor } from 'react-native';

/*
 * New Architecture (Fabric) cannot render @react-native-community/art, whose Android and iOS
 * implementations rely on custom shadow nodes. Fabric does support the CSS-like `boxShadow`
 * style (outset and inset), so the ART layers are replaced with a single View when Fabric is on.
 */
export function isFabric() {
  return global.nativeFabricUIManager != null;
}

/* Fold shadowOpacity into the colour, since boxShadow has no separate opacity. */
export function colorWithOpacity(color, opacity = 1) {
  const processed = processColor(color);
  if (typeof processed !== 'number') {
    return color;
  }
  const argb = processed >>> 0; // Android returns a signed int
  const a = ((argb >>> 24) & 255) / 255;
  const r = (argb >>> 16) & 255;
  const g = (argb >>> 8) & 255;
  const b = argb & 255;
  return `rgba(${r}, ${g}, ${b}, ${Number((a * opacity).toFixed(3))})`;
}

/*
 * Props are the ART props built by transformStyleProps / Neomorph: shadowOffset is {x, y}
 * and shadowRadius is already doubled, which matches a CSS blur radius. The Android-only
 * ART scaling (transformShadowPropsForAndroid) is not applied: boxShadow renders the same
 * on both platforms.
 */
export function toBoxShadow(
  { shadowOffset, shadowRadius, shadowColor, shadowOpacity },
  inset,
) {
  return [
    {
      offsetX: shadowOffset?.x || 0,
      offsetY: shadowOffset?.y || 0,
      blurRadius: shadowRadius || 0,
      color: colorWithOpacity(
        shadowColor || 'black',
        shadowOpacity == null ? 1 : shadowOpacity,
      ),
      inset: !!inset,
    },
  ];
}
