import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function SwaggerUIContainer() {
  return (
    <div className="p-4">
      <SwaggerUI url={`${import.meta.env.VITE_API_URL}/openapi.json`} />
    </div>
  );
}
