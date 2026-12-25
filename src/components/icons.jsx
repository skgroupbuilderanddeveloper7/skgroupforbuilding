import {
  Handshake, Building2, Trees, TrendingUp, Layers, Ruler, Tag, Columns2, MapPin,
  Route, TrainFront, ShoppingCart, GraduationCap, ShoppingBag,
} from 'lucide-react';

const map = {
  handshake: Handshake, building: Building2, land: Trees, chart: TrendingUp,
  layers: Layers, ruler: Ruler, tag: Tag, split: Columns2, pin: MapPin, route: Route,
  train: TrainFront, cart: ShoppingCart, school: GraduationCap, bag: ShoppingBag,
};

export default function Icon({ name, ...props }) {
  const Cmp = map[name] || Building2;
  return <Cmp {...props} />;
}
