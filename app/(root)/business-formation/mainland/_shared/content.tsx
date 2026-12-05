import React, { Suspense } from "react";
import type { Metadata } from "next";
import Button from "../../../App_Chunks/Components/Button";
import { MdLabelImportant } from "react-icons/md";
import Banner from "../../../App_Chunks/Components/Banner";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";
import data from "../../../App_Chunks/Components/mainland";
import BreadCrumb from "../../../App_Chunks/Components/BreadCrumb";
import {
  RevealUpRotate,
  RevealUp,
} from "../../../App_Chunks/Components/Reveal";
import ScrollToTarget from "./ScrollToTarget";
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
    case "Dubai-Mainland".toLowerCase():
      metaInfo = {
        title: "Start Your Company in Dubai Mainland, UAE",
        description:
          "At Biz Growth, we provide a wide range of services on business formation for entrepreneurs, startups, and established businesses looking to expand to Dubai Mainland.",
      };
      break;
    case "Sharjah-Mainland".toLowerCase():
      metaInfo = {
        title: "Mainland Company Formation in Sharjah, UAE",
        description:
          "Whether you're looking to start a new business or expand your operations, our professional services ensure an efficient process for securing your Mainland license in Sharjah.",
      };
      break;
    case "Abu-Dhabi-Mainland".toLowerCase():
      metaInfo = {
        title: "Setup Your Company in Abu Dhabi Mainland, UAE",
        description:
          "At Biz Growth, we provide a wide range of services for entrepreneurs, startups, and established businesses looking to expand to Abu Dhabi Mainland.",
      };
      break;
    case "Ajman-Mainland".toLowerCase():
      metaInfo = {
        title: "Ajman Mainland Business Setup, UAE",
        description:
          "Ajman offers an attractive business environment for entrepreneurs and companies looking to start a company in the UAE Mainland. Whether starting a small business or setting up a large-scale operation, our professional team is here to guide you through every step.",
      };
      break;
    case "Fujairah-Mainland".toLowerCase():
      metaInfo = {
        title: "Business Setup in Fujairah Mainland, UAE",
        description:
          "Fujairah offers an attractive business environment for entrepreneurs and companies looking to start a company in UAE Mainland. Whether you're starting a small business or setting up a large-scale operation, our professional team is here to guide you through every step.",
      };
      break;
    default:
      metaInfo = {
        title: "Business Setup in UAE - Mainland",
        description:
          "Learn about the business setup process in the UAE Mainland. Find out the best solutions for establishing your company.",
      };
      break;
  }

  return metaInfo;
}

export function metadataFor(slug: string): Metadata {
  const metaInfo = getMetaInfo(slug);
  const path = `/business-formation/mainland/${slug}`;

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

export function MainlandServicePage({ slug }: { slug: string }) {
  const serviceName = slug;
  const breadcrumbParam = slug;
  const path = `/business-formation/mainland/${breadcrumbParam}`;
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
      {(() => {
        return (
          <div className="w-full">
            <Suspense fallback={null}>
              <ScrollToTarget />
            </Suspense>
            <BreadCrumb path={path} params={breadcrumbParam} />
            <div className="container w-full mt-12 grid place-items-center grid-cols-1 lg:grid-cols-2 gap-14">
              <div className="w-full">
                <div>{processData?.heroTitle}</div>

                <p className="text-lg text-center lg:text-start font-Satoshi mt-4">
                  {processData?.heroDescription}
                </p>
                <div className="flex justify-center mt-5 lg:justify-start">
                  <Link href={"/contact"}>
                    <Button>Get Expert Consultation</Button>
                  </Link>
                </div>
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
                  <RevealUpRotate
                    key={index}
                    index={index}
                    className="w-full rounded-lg flex flex-col justify-between items-start bg-[#C2DAC2] p-5"
                  >
                    <div className="">
                      <div className="size-12 text-3xl flex justify-center items-center bg-[#A4C9A4] rounded-full">
                        {elem?.icon}
                      </div>
                      <p className="font-SplineSans mt-6 text-xl font-semibold">
                        {elem.title}
                      </p>
                      <p className="font-Satoshi text-lg mt-1">{elem.desc}</p>
                    </div>
                  </RevealUpRotate>
                ))}
              </div>
            </div>

            <div className="w-full container my-24">
              <div>{processData?.thirdTitle}</div>
              <p className="text-center font-Satoshi mt-3">
                {processData?.thirdSubDesc}
              </p>

              <div className="grid grid-cols-1 mt-14 lg:grid-cols-3 gap-5">
                {processData?.thirdPoints.map((elem, index) => (
                  <RevealUp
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
                  </RevealUp>
                ))}
              </div>
            </div>
            <div className="w-full container my-24">
              <div>{processData?.fourthTitle}</div>
              <StepsTracker items={processData?.fourthPoints ?? []} />
            </div>
            <div className="w-full container  my-24 py-14" id={"table"}>
              <div>{processData?.sixthTitle}</div>

              <div className="mt-14 overflow-auto">
                <table className="w-[600px] lg:w-full  border-collapse border border-gray-300">
                  <thead className="bg-[#9ccc65]">
                    <tr>
                      {processData?.sixthTableHead.map((elem, index) => (
                        <th
                          key={index}
                          className="border border-gray-300  py-2"
                        >
                          <div className=" flex font-Satoshi text-lg text-[#152b0c] justify-start px-5 w-full">
                            {elem}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {processData?.sixthTableBody.map((item, index) => (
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
                              {item.docs.map((doc, id) => (
                                <li
                                  key={id}
                                  className="border flex items-center gap-2 py-2 px-5"
                                >
                                  <div>
                                    <MdLabelImportant className="text-lime-800" />
                                  </div>
                                  {doc}
                                </li>
                              ))}
                            </ul>
                          </td>
                        ) : null}

                        {serviceName?.toLowerCase() == "sharjah mainland" &&
                        "doc2" in item ? (
                          <td className="border border-gray-300  ">
                            <ul>
                              <li className="border flex items-center gap-2 py-2 px-5">
                                <div>
                                  <MdLabelImportant className="text-lime-800" />
                                </div>
                                {item.doc1}
                              </li>
                            </ul>
                          </td>
                        ) : null}
                        {serviceName?.toLowerCase() == "sharjah mainland" &&
                        "doc2" in item ? (
                          <td className="border border-gray-300  ">
                            <ul>
                              <li className="border flex items-center gap-2 py-2 px-5">
                                <div>
                                  <MdLabelImportant className="text-lime-800" />
                                </div>
                                {item.doc2}
                              </li>
                            </ul>
                          </td>
                        ) : null}
                        {serviceName?.toLowerCase() == "sharjah mainland" &&
                        "doc2" in item ? (
                          <td className="border border-gray-300  ">
                            <ul>
                              <li className="border flex items-center gap-2 py-2 px-5">
                                <div>
                                  <MdLabelImportant className="text-lime-800" />
                                </div>
                                {item.doc3}
                              </li>
                            </ul>
                          </td>
                        ) : null}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3">
                <p className="font-Satoshi text-sm">
                  {processData?.tableFooter}
                </p>
              </div>

              {processData?.keyPoints ? (
                <div className="w-full mt-4">
                  <div>
                    <p className="text-md font-SplineSans font-medium">
                      Key Points:
                    </p>
                  </div>
                  <div className="w-full mt-1">
                    <ul>
                      {processData.keyPoints.map((item, index) => (
                        <li key={index}>
                          <p className={"text-sm font-Satoshi"}>
                            <span className="font-semibold font-SplineSans">
                              {item.title}:{" "}
                            </span>{" "}
                            {item.desc}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
              {processData?.ajmanKeypoints ? (
                <div className="w-full mt-4">
                  <div>
                    <p className="text-lg font-SplineSans font-medium">
                      Key Notes to Keep in Mind for AJMAN Mainland License
                    </p>
                  </div>
                  <div className="w-full mt-1">
                    <ul>
                      {processData.ajmanKeypoints.map((item, index) => (
                        <li
                          key={index}
                          className="font-Satoshi font-normal flex items-center gap-2"
                        >
                          <div className="size-2 bg-lime-700 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
              {processData?.fujairahKeypoints ? (
                <div className="w-full mt-4">
                  <div>
                    <p className="text-lg font-SplineSans font-semibold">
                      Compliance and Post-Setup Services in Fujairah Mainland
                      License
                    </p>
                    <p className="font-Satoshi text-md font-medium">
                      Once your company is set up, you will need to comply with
                      ongoing requirements, including:
                    </p>
                  </div>
                  <div className="w-full mt-1">
                    <ul>
                      {processData.fujairahKeypoints.map((item, index) => (
                        <li
                          key={index}
                          className="font-Satoshi font-normal flex items-center gap-2"
                        >
                          <div className="size-2 bg-lime-700 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </div>

            {processData?.seventhTitle ? (
              <div className="w-full container my-24">
                <div>{processData?.seventhTitle}</div>
                <div className="w-full mt-14">
                  <Carousel className="w-full ">
                    <CarouselContent>
                      {processData?.seventhPoints?.map((item, index) => (
                        <CarouselItem
                          key={index}
                          className="basis-1/2 lg:basis-1/3"
                        >
                          <div className="w-full border bg-[#dff2d8] border-lime-700 p-5 rounded-xl h-full">
                            <p className="text-xl font-semibold font-SplineSans">
                              {item.title}
                            </p>
                            <p className="font-Satoshi mt-1">{item.desc}</p>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                </div>
              </div>
            ) : null}

            <Banner
              title={processData?.bannerTitle}
              desc={processData?.bannerDesc}
            />
          </div>
        );
      })()}
    </>
  );
}
