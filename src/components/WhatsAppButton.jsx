import React from 'react';

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/917738816074"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-8 h-8"
      >
        <path d="M12.031 0C5.385 0 0 5.384 0 12.031c0 2.115.548 4.184 1.589 6.007L.182 23.4l5.485-1.439A11.966 11.966 0 0012.031 24c6.645 0 12.03-5.384 12.03-12.03S18.676 0 12.031 0zm0 21.996c-1.782 0-3.528-.479-5.06-1.385l-.363-.214-3.766.988.999-3.67-.235-.374a9.97 9.97 0 01-1.543-5.31c0-5.534 4.502-10.035 10.035-10.035 5.534 0 10.036 4.501 10.036 10.035 0 5.533-4.502 10.035-10.035 10.035zm5.503-7.514c-.302-.15-1.787-.882-2.062-.983-.275-.1-.476-.15-.676.15-.201.301-.78 .983-.956 1.183-.176.2-.351.226-.653.076-.301-.15-1.275-.47-2.428-1.5-.898-.802-1.503-1.792-1.678-2.093-.175-.301-.018-.464.133-.614.135-.135.301-.351.452-.526.15-.175.2-.301.301-.5.1-.2.05-.376-.025-.526-.075-.15-.676-1.628-.926-2.23-.243-.586-.489-.506-.676-.516-.175-.008-.376-.008-.576-.008s-.526.075-.802.376c-.276.301-1.053 1.028-1.053 2.507s1.078 2.908 1.228 3.108c.15.2 2.118 3.235 5.132 4.537.717.309 1.277.493 1.713.63.719.227 1.373.195 1.888.118.577-.086 1.787-.727 2.038-1.431.251-.703.251-1.305.176-1.431-.076-.126-.277-.201-.578-.352z" />
      </svg>
      <span className="absolute right-full mr-4 bg-white text-gray-900 text-sm font-semibold px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;
