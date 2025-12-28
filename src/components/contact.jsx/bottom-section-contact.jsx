const BottomSection = ({contactInfoData}) => {
  return (
    <div className="col-span-full mt-10">
      {contactInfoData &&
        contactInfoData.length > 0 &&
        contactInfoData.map((contact, index) => (
          <div key={index} className="relative mb-10">
            {/* Responsive wrapper for iframe */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
              <iframe
                aria-label="start"
                src={contact.location}
                width="100%"
                height="100%" // Set height to 100% to fill the wrapper
                allowFullScreen={true}
                loading="lazy"
                className="absolute top-0 left-0 fadeEffect grayscale mt-[1rem]"
              ></iframe>
            </div>
          </div>
        ))}
    </div>
  );
};

export default BottomSection;