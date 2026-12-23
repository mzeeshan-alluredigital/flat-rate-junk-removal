import React from "react";
import BrooklynAreaPage from "../BrooklynAreaPage.jsx";
import neighborhoods from "../brooklyn-neighborhoods.json";
export default function Page() { return <BrooklynAreaPage content={neighborhoods["junk-removal-service-prospect-heights-brooklyn-ny"]} />; }
