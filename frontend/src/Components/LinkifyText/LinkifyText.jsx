const LinkifyText = ({ text }) => {
  const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;

  const parts = text.split(urlRegex);

  return (
    <>
      {parts.map((part, index) => {
        if (/^(https?:\/\/|www\.)/i.test(part)) {
          const url = part.startsWith("www.") ? `https://${part}` : part;

          return (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                color: "#1E3769",
                textDecoration: "underline",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              {part}
            </a>
          );
        }

        return part;
      })}
    </>
  );
};

export default LinkifyText;
