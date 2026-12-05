import React from "react";
import type { Metadata } from "next";
import Button from "@/app/(root)/App_Chunks/Components/Button";
import { MdLabelImportant } from "react-icons/md";
import Banner from "@/app/(root)/App_Chunks/Components/Banner";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import data from "@/app/(root)/App_Chunks/Components/Accounting";
import BreadCrumb from "@/app/(root)/App_Chunks/Components/BreadCrumb";
import {
  RevealUpRotate,
  RevealUp,
} from "@/app/(root)/App_Chunks/Components/Reveal";
import StepsTracker from "./StepsTracker";
import { serviceJsonLd } from "@/app/(root)/App_Chunks/lib/seo";

function getMetaInfo(slug: string) {
  const serviceName = decodeURIComponent(slug);

  let metaInfo = {
    title: "Business Setup in UAE - Mainland",
    description:
      "Learn about the business setup process in the UAE Mainland. Find out the best solutions for establishing your company.",
  };

  switch (serviceName) {
    case "VAT-Consultancy".toLowerCase():
      metaInfo = {
        title: "VAT Consultancy Service in Dubai, UAE",
        description:
          "We specialize in providing expert VAT consulting services for businesses of all sizes. If your business is ready to optimize your VAT processes or need professional advice, contact us today for a free consultation.",
      };
      break;
    case "Corporate-Tax".toLowerCase():
      metaInfo = {
        title: "Tax Consultants in Dubai, UAE",
        description:
          "Whether you’re a startup or an established corporation, Biz Growth is your trusted partner for navigating the complexities of corporate tax. Contact us today to schedule a consultation and learn more about how our corporate tax services can benefit your business.",
      };
      break;
    case "Accounting-and-Bookkeeping".toLowerCase():
      metaInfo = {
        title: "Expert Bookkeeping and Accounting Service in Dubai",
        description:
          "Whether you’re a startup or an established corporation, Biz Growth is your trusted partner for navigating the complexities of bookkeeping and accounting. Contact us today to schedule a consultation and learn more about how our services can benefit your business.",
      };
      break;
    case "Auditing".toLowerCase():
      metaInfo = {
        title: "Professional Auditing Service in Dubai, UAE",
        description:
          "We specialize in providing professional auditing services designed to simplify your business operations. We offer solutions to help you stay organized, save time, and make informed financial decisions.",
      };
      break;
    default:
      metaInfo = {
        title: "Financial Services in UAE | Biz Growth",
        description:
          "Explore a range of expert financial services in Dubai, from VAT consultancy to corporate tax, accounting, and auditing services. Let Biz Growth guide your business toward financial success with our expert consulting and tailored solutions.",
      };
      break;
  }

  return metaInfo;
}

export function metadataFor(slug: string): Metadata {
  const metaInfo = getMetaInfo(slug);
  const path = `/business-solutions/accounting/${slug}`;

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

export const AccountingServicePage = ({ slug }: { slug: string }) => {
  const serviceName = decodeURIComponent(slug);
  const breadcrumbParam = slug;
  const path = `/business-solutions/accounting/${breadcrumbParam}`;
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
      <div className="w-full">
        <BreadCrumb path={path} params={breadcrumbParam} />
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

        {processData?.corpTaxTitle ? (
          <div className="w-full container my-14 grid grid-cols-1">
            <div>
              {processData?.corpTaxTitle}
              <div className="text-lg font-Satoshi">
                {processData?.corpTaxDesc}
              </div>
            </div>
          </div>
        ) : null}

        <div className="w-full container my-24">
          <div>{processData?.secondTitle}</div>
          {processData?.AccBookPoints ? (
            <div className="grid grid-cols-1 my-16 lg:grid-cols-3 gap-5 container">
              {processData?.AccBookPoints.map((elem: any, index: number) => (
                <div key={index} className="w-full rounded-lg bg-[#C2DAC2] p-6">
                  <div className="text-3xl ">{elem?.title}</div>
                  <ul className="mt-5">
                    {elem.points.map((item: any, id: number) => (
                      <li key={id}>
                        <div className="flex items-start gap-2">
                          <div>
                            <div className="size-2 bg-lime-800 mt-2 rounded-full" />
                          </div>
                          <p className="font-Satoshi">
                            <span className="font-bold font-SplineSans">
                              {item.title}{" "}
                            </span>
                            {":"} {item.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}
          <div className="w-full ">
            <p className="w-full text-center font-Satoshi text-lg">
              {processData?.secondSubDescription}
            </p>
          </div>

          <div className="my-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {processData?.secondPoints &&
              processData?.secondPoints.map((elem, index) => (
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

        {processData?.corpTitle ? (
          <div className="w-full container my-24">
            <div>{processData?.corpTitle}</div>

            <div className="mt-10">
              <table className="w-full border-collapse border border-gray-300">
                <thead className="bg-[#9ccc65]">
                  <tr>
                    {Array.isArray(processData?.corpTableHead) &&
                      processData?.corpTableHead.map(
                        (elem: string, index: number) => (
                          <th
                            key={index}
                            className="border border-gray-300  py-2"
                          >
                            <div className=" flex font-Satoshi text-lg text-[#152b0c] justify-start px-5 w-full">
                              {elem}
                            </div>
                          </th>
                        ),
                      )}
                  </tr>
                </thead>
                <tbody>
                  {processData?.corpTableBody &&
                    processData?.corpTableBody.map(
                      (item: any, index: number) => (
                        <tr key={index} className="font-Satoshi">
                          <td className="border text-lg border-gray-300  py-2">
                            <div className="w-full flex justify-start font-semibold px-5">
                              {item.title}
                            </div>
                          </td>

                          {serviceName?.toLowerCase() !== "auditing" &&
                          "desc1" in item ? (
                            <td className="border border-gray-300  ">
                              <ul>
                                <li className="border flex items-center gap-2 py-2 px-5">
                                  <MdLabelImportant className="text-lime-800" />
                                  {item.desc1}
                                </li>
                              </ul>
                            </td>
                          ) : null}

                          {serviceName?.toLowerCase() !== "auditing" &&
                          "desc2" in item ? (
                            <td className="border border-gray-300  ">
                              <ul>
                                <li className="border flex items-center gap-2 py-2 px-5">
                                  <MdLabelImportant className="text-lime-800" />
                                  {item.desc2}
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
        ) : null}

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
        {processData?.sixthTitle ? (
          <div className="w-full container my-24">
            <div>{processData?.sixthTitle}</div>

            <div className="mt-10">
              <table className="w-full border-collapse border border-gray-300">
                <thead className="bg-[#9ccc65]">
                  <tr>
                    {Array.isArray(processData?.sixthTableHead) &&
                      processData?.sixthTableHead.map(
                        (elem: string, index: number) => (
                          <th
                            key={index}
                            className="border border-gray-300  py-2"
                          >
                            <div className=" flex font-Satoshi text-lg text-[#152b0c] justify-start px-5 w-full">
                              {elem}
                            </div>
                          </th>
                        ),
                      )}
                  </tr>
                </thead>
                <tbody>
                  {processData?.sixthTableBody &&
                    processData?.sixthTableBody.map(
                      (item: any, index: number) => (
                        <tr key={index} className="font-Satoshi">
                          <td className="border text-lg border-gray-300  py-2">
                            <div className="w-full flex justify-start font-semibold px-5">
                              {item.title}
                            </div>
                          </td>

                          {serviceName?.toLowerCase() !== "auditing" &&
                          "doc1" in item ? (
                            <td className="border border-gray-300  ">
                              <ul>
                                <li className="border flex items-start gap-2 py-2 px-5">
                                  <div>
                                    <MdLabelImportant className="text-lime-800 mt-1" />
                                  </div>
                                  {item.doc1}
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
        ) : null}

        {processData?.seventhTitle ? (
          <div className="w-full container my-24">
            <div>{processData?.seventhTitle}</div>
            <div className="w-full mt-14">
              <Carousel className="w-full ">
                <CarouselContent>
                  {processData?.seventhPoints?.map(
                    (item: any, index: number) => (
                      <CarouselItem key={index} className="basis-1/3">
                        <div className="w-full border bg-[#dff2d8] border-lime-700 p-5 rounded-xl h-full">
                          <p className="text-xl font-semibold font-SplineSans">
                            {item.title}
                          </p>
                          <p className="font-Satoshi mt-1">{item.desc}</p>
                        </div>
                      </CarouselItem>
                    ),
                  )}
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
    </>
  );
};
