import type { Dil } from "@/lib/site/metin";
import { Arazi, Basla, Bulgular, Panel, Sinirlar, VeriKaynaklari } from "./Bolumler";
import Gecis from "./Gecis";
import SahaYili from "./SahaYili";
import Sayfa from "./Sayfa";

export default function AnaSayfa({ dil }: { dil: Dil }) {
  return (
    <Sayfa dil={dil}>
      <Gecis dil={dil} />
      <SahaYili dil={dil} />
      <Bulgular dil={dil} />
      <Panel dil={dil} />
      <Arazi dil={dil} />
      <Sinirlar dil={dil} />
      <VeriKaynaklari dil={dil} />
      <Basla dil={dil} />
    </Sayfa>
  );
}
