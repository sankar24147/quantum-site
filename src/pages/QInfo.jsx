import PageHeader from "../components/PageHeader";
import QInfoMainSection from "../components/qinfo/QInfoMainSection"
import BroadAreasSection from "../components/qinfo/BroadAreasSection";
import ImpactSection from "../components/qinfo/ImpactSection";
import SimpleFooter from "../components/SimpleFooter";

function QInfo() {
  return (
    <>
      <PageHeader title="Quantum Info" />
      <QInfoMainSection />
      <BroadAreasSection />
      <ImpactSection />
      <SimpleFooter />
    </>
  );
}

export default QInfo;