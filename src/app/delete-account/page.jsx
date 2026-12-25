import React from 'react';

export default function DeleteAccount() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden pt-20">
        <h1 className="text-5xl md:text-7xl font-extrabold text-center pt-10">
          Delete ThesisWorks Account
        </h1>
        <p className="text-center text-gray-500 mt-5 font-medium">
          ThinkAct AI · ThesisWorks Android and iOS apps
        </p>

        <div className="mt-10 space-y-8 mb-20">
          <div>
            <h2 className="text-2xl font-bold mb-5">Request account and data deletion</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You can request deletion of your ThesisWorks account and associated personal data from this page. You do not need to reinstall the ThesisWorks app to submit this request.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Email <a href="mailto:privacy@thinkact.ai?subject=ThesisWorks%20account%20and%20data%20deletion%20request" className="text-blue-600 hover:underline">privacy@thinkact.ai</a> from the email address on your ThesisWorks account. Include your name and a request to delete your ThesisWorks account and associated data.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <a
                href="mailto:privacy@thinkact.ai?subject=ThesisWorks%20account%20and%20data%20deletion%20request"
                className="inline-block mt-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
              >
                Request account deletion
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-5">What we delete</h2>
            <p className="text-gray-700 leading-relaxed">
              After we verify the request, we delete the ThesisWorks account and associated personal data, including account profile information, authentication records, and user-generated ThesisWorks content tied to that account. We may retain certain information where required by law.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-5">Contact</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              ThinkAct AI, 26 Lenard Way, Parsippany, NJ 07054
            </p>
            <p className="text-gray-700 leading-relaxed">
              See the <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a> for more information.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
