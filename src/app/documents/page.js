"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function DocumentsPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#f7f7f7", padding: "16px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 2px 12px rgba(0,0,0,.08)",
        }}
      >
        <SwaggerUI
          url="/api/docs"
          docExpansion="list"
          defaultModelsExpandDepth={0}
        />
      </div>
    </div>
  );
}