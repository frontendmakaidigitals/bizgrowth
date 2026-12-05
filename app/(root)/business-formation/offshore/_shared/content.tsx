import React from "react";
import type { Metadata } from "next";
import Button from "@/app/(root)/App_Chunks/Components/Button";
import { MdLabelImportant } from "react-icons/md";
import Banner from "@/app/(root)/App_Chunks/Components/Banner";
import data from "@/app/(root)/App_Chunks/Components/offshore";
import Link from "next/link";
import BreadCrumb from "@/app/(root)/App_Chunks/Components/BreadCrumb";
import StepsTracker from "./StepsTracker";
import { serviceJsonLd } from "../../../App_Chunks/lib/seo";

function getMetaInfo(slug: string) {
  const serviceName = slug;

  let metaInfo = {
    title: "Business Setup in UAE - Mainland",
    description:
      "Learn about the business setup process in the UAE Mainland. Find out the best solutions for establishing your company.",
  };

  switch (serviceName) {
    case "Dubai-Offshore".toLowerCase():
      metaInfo = {
        title: "Dubai Offshore Company Formation | UAE",
        description:
          "Form your Dubai Offshore company with ease. Enjoy 100% foreign ownership, tax benefits, and access to global markets. Start your Dubai Offshore company setup today!",
      };
      break;
    case "Jafza-Offshore".toLowerCase():
      metaInfo = {
        title: "Offshore Company Formation in JAFZA | UAE",
        description:
          "Set up your Offshore company in JAFZA, Dubai's leading free zone. Benefit from 100% ownership, tax exemptions, and access to international markets. Start your JAFZA Offshore company today!",
      };
      break;
    case "Rak-ICC-Offshore".toLowerCase():
      metaInfo = {
        title: "RAK ICC Offshore Company Formation in UAE",
        description:
          "Form your Offshore company in RAK ICC, Ras Al Khaimah's premier offshore jurisdiction. Enjoy 100% ownership, tax benefits, and privacy protection. Start your RAK ICC Offshore company today!",
      };
      break;
    case "Ajman-Offshore".toLowerCase():
      metaInfo = {
        title: "Ajman Offshore Company Formation in UAE",
        description:
          "Set up your Offshore company in Ajman, a cost-effective and flexible jurisdiction. Enjoy 100% ownership, tax advantages, and privacy protection. Start your Ajman Offshore company today!",
      };
      break;
    default:
      metaInfo = {
        title: "Offshore Company Formation in UAE",
        description:
          "Explore the best offshore company formation options in the UAE. Enjoy 100% ownership, tax benefits, and access to global markets. Start your offshore company setup today!",
      };
      break;
  }

  return metaInfo;
}

export function metadataFor(slug: string): Metadata {
  const metaInfo = getMetaInfo(slug);
  const path = `/business-formation/offshore/${slug}`;

  return {
    title: metaInfo.title,
    description: metaInfo.description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      siteName: "Biz Growth Consultancy",
      title: metaInfo.title,
      description: metaInfo.description,
    },
  };
}

export const OffshoreServicePage = ({ slug }: { slug: string }) => {
  const serviceName = slug;
  const rawServiceSlug = slug;
  const path = `/business-formation/offshore/${rawServiceSlug}`;
  const metaInfo = getMetaInfo(slug);
  const jsonLd = serviceJsonLd({
    name: metaInfo.title,
    description: metaInfo.description,
    path,
  });

  const processData =
    data.find(
      (item) => item.name.toLowerCase() === serviceName?.toLowerCase(),
    ) || null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {(() => (
        <div className="w-full">
          <BreadCrumb path={path} params={rawServiceSlug} />
          <div className="container w-full mt-12 grid place-items-center grid-cols-1 lg:grid-cols-2 gap-14">
            <div className="w-full">
              <div>{processData?.heroTitle}</div>

              <p className="text-lg font-Satoshi mt-4">
                {processData?.heroDescription}
              </p>

              <Link href={"/contact"}>
                <Button className="mt-5">Get Expert Consultation</Button>
              </Link>
            </div>
            <div className="w-full flex justify-center items-center">
              <img src={processData?.heroImg} />
            </div>
          </div>

          <div className="w-full container my-24">
            <div>{processData?.secondTitle}</div>
            <div className="w-full ">
              <p className="w-full text-center font-Satoshi text-lg">
                {processData?.secondSubDescription}
              </p>
            </div>

            <div className="my-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {processData?.secondPoints.map((elem, index) => (
                <div
                  key={index}
                  className="w-full flex flex-col justify-between items-start rounded-lg bg-[#C2DAC2] p-5"
                >
                  <div>
                    <div className="size-12 text-3xl flex justify-center items-center bg-[#A4C9A4] rounded-full">
                      {elem?.icon}
                    </div>
                    <p className="font-SplineSans mt-6 text-xl font-semibold">
                      {elem.title}
                    </p>
                    <p className="font-Satoshi text-lg mt-1">{elem.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full container my-24">
            <div>{processData?.thirdTitle}</div>
            <p className="text-center font-Satoshi mt-3">
              {processData?.thirdSubDesc}
            </p>

            {processData?.thirdPoints.length ? (
              <div className="grid grid-cols-1 mt-14 lg:grid-cols-3 gap-5">
                {processData?.thirdPoints.map((elem, index) => (
                  <div
                    key={index}
                    className="w-full relative border border-gray-300 gap-2 flex overflow-hidden justify-center p-5 items-start bg-linear-to-br from-[#DAFFEE] to-[#E2FCFF] rounded-xl"
                  >
                    <div className="w-full h-full absolute top-0 left-0">
                      <img
                        src={"/media/mainland/noiseEffect.svg"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="relative z-20">
                      <div className="size-7 rounded-full">
                        <img src={"/media//mainland/checked.png"} />
                      </div>
                    </div>
                    <div className="relative z-20">{elem}</div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div className="w-full container my-24">
            <div>{processData?.fourthTitle}</div>
            <StepsTracker items={processData?.fourthPoints ?? []} />
          </div>
          <div className="w-full container my-24">
            <div>{processData?.sixthTitle}</div>

            <div className="mt-10">
              <table className="w-full border-collapse border border-gray-300">
                <thead className="bg-[#9ccc65]">
                  <tr>
                    {processData?.sixthTableHead.map((elem, index) => (
                      <th key={index} className="border border-gray-300  py-2">
                        <div className=" flex font-Satoshi text-lg text-[#152b0c] justify-start px-5 w-full">
                          {elem}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {processData?.sixthTableBody.map(
                    (item: any, index: number) => (
                      <tr key={index} className="font-Satoshi">
                        <td className="border text-lg border-gray-300  py-2">
                          <div className="w-full flex justify-start font-semibold px-5">
                            {item.title}
                          </div>
                        </td>

                        {serviceName?.toLowerCase() !== "sharjah mainland" &&
                        "docs" in item &&
                        Array.isArray(item?.docs) ? (
                          <td className="border border-gray-300">
                            <ul>
                              {item.docs.map((doc: string, id: number) => (
                                <li
                                  key={id}
                                  className="border flex items-start gap-2 py-2 px-5"
                                >
                                  <div>
                                    <MdLabelImportant className="text-lime-800 mt-1" />
                                  </div>
                                  {doc}
                                </li>
                              ))}
                            </ul>
                          </td>
                        ) : null}

                        {serviceName && "doc1" in item ? (
                          <td className="border border-gray-300  ">
                            <ul>
                              <li className="border flex items-start gap-2 py-2 px-5">
                                <div>
                                  <MdLabelImportant className="text-lime-800 mt-1" />
                                </div>
                                {item?.doc1}
                              </li>
                            </ul>
                          </td>
                        ) : null}
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-3">
              <p className="font-Satoshi text-sm">{processData?.tableFooter}</p>
            </div>
          </div>

          <Banner
            title={processData?.bannerTitle}
            desc={processData?.bannerDesc}
          />
        </div>
      ))()}
    </>
  );
};
