// lib/icons.tsx
import { Home, LucideIcon, Settings, User } from 'lucide-react-native';
import { cssInterop } from 'nativewind';

function iconWithNativeWind(icon: LucideIcon) {
  cssInterop(icon, {
    className: {
      target: "style",
      nativeStyleToProp: {
        color: "stroke",
        width: true,
        height: true,
      },
    },
  });
}

// Register all icons you plan to use
const Icon = { 
    Home, Settings, User 
};
(Object.values(Icon)).forEach(iconWithNativeWind);

export default Icon;
