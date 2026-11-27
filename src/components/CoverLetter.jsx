export default function CoverLetter({ data }) {
  const fullName = data.fullName?.trim();
  const role = data.role?.trim();
  const companyName = data.companyName?.trim();
  const coverLetterBody = data.coverLetterBody?.trim();

  const contactItems = [
    data.email?.trim(),
    data.phone?.trim(),
    data.location?.trim(),
  ].filter(Boolean);

  const signoffContact = [data.phone?.trim(), data.email?.trim()].filter(
    Boolean
  );

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hasHeader = fullName || role || contactItems.length > 0;

  return (
    <div className="a4-sheet">
      {hasHeader && (
        <header className="resume-header">
          {fullName && <h1>{fullName}</h1>}
          {role && <p className="subtitle">{role}</p>}
          {contactItems.length > 0 && (
            <p className="contact">{contactItems.join(" | ")}</p>
          )}
        </header>
      )}

      <div className="letter-body">
        <p className="letter-date">{today}</p>

        {(companyName || fullName || role || coverLetterBody) && (
          <>
            <p>
              <strong>To,</strong>
              <br />
              The Hiring Manager,
              {companyName && (
                <>
                  <br />
                  {companyName}
                </>
              )}
            </p>

            {role && (
              <p>
                <strong>Subject: Application for the position of {role}</strong>
              </p>
            )}

            <p>Dear Hiring Team,</p>

            {coverLetterBody && <p>{coverLetterBody}</p>}

            <p>
              Please find my resume attached for your review. Thank you for your
              time and consideration.
            </p>

            {(fullName || signoffContact.length > 0) && (
              <p className="letter-signoff">
                Sincerely,
                {fullName && (
                  <>
                    <br />
                    <strong>{fullName}</strong>
                  </>
                )}
                {signoffContact.length > 0 && (
                  <>
                    <br />
                    {signoffContact.join(" | ")}
                  </>
                )}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}