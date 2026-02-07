"use client";

import React from "react";

function AboutPage() {
  console.log("this is about page");
  return <div>AboutPage</div>;
}

export async function getServerSideProps() {
  console.log("function on server");
  return {
    props: {},
  };
}

export default AboutPage;
