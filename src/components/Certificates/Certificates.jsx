import CertificateCard from "./CertificateCard";

const Certificates = () => {
  return (
    <div id="Certificates" className="p-10 md:p-20 text-white">
      <h1 className="text-3xl md:text-5xl font-bold">Certificates</h1>

      <div className="flex flex-wrap gap-6 mt-8">
        <CertificateCard
          title="Python Certificate"
          issuer="Infosys"
          date="March 2025"
          link="https://drive.google.com/file/d/1u6lZteKvmD4zjfKffdJCfgKckUUsbmAw/view?usp=drive_link"
        />

        <CertificateCard
          title="Android development Certificate"
          issuer="Google"
          date="Sept 2025"
          link="https://drive.google.com/file/d/1-1LBV0vyBcxV87sEk-yLC7dtTdQDcyyT/view?usp=drive_link"
        />

        <CertificateCard
          title="Python Certificate"
          issuer="Geeks for Geeks"
          date="2025"
          link="https://drive.google.com/file/d/1Uxjv9lX-lJcfNnitv5GAkjy48zQBNPkS/view?usp=drive_link"
        />

        <CertificateCard
          title="java Certificate"
          issuer="Infosys"
          date="Aug 2024"
          link="https://drive.google.com/file/d/1WFE6AvvwhiYLgrApdJM1wqlv6R-gXoEU/view?usp=drive_link"
        />

        <CertificateCard
          title="Linux Essentials Certificate"
          issuer="Cisco"
          date="Oct 2025"
          link="https://drive.google.com/file/d/1papKGjZeAdA-9OiTJsuQLDf3eT1nfJqo/view?usp=drive_link"
        />

        <CertificateCard
          title="CSS Spoken Tutorial Certificate"
          issuer="Edupyramids, SINE, IIT Bombay"
          date="Sept 2025"
          link="https://drive.google.com/file/d/1papKGjZeAdA-9OiTJsuQLDf3eT1nfJqo/view?usp=drive_link"
        />

        <CertificateCard
          title="Agile Software Development Certificate"
          issuer="Infosys"
          date="July 2025"
          link="https://drive.google.com/file/d/1nSAsR0Xs9v8tfeShCddwBflQ9infuIWD/view?usp=drive_link"
        />

        <CertificateCard
          title="Network Security Certificate"
          issuer="Cisco"
          date="July 2024"
          link="https://drive.google.com/file/d/1-vOyK4fNTWce_kGM8lZ2sHoOmTB4zlqz/view?usp=drive_link"
        />
      </div>
    </div>
  );
};

export default Certificates;
