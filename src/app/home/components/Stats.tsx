'use client'

import { quickStartSteps } from '@/config/apiExamples'
import { DOCS_URL } from '@/config/constants'
import { Icon } from '@iconify/react'
import Image from 'next/image'

import cloud01 from '@/assets/images/locations/cloud-01.webp'
import cloud06 from '@/assets/images/locations/cloud-06.webp'
import glob from '@/assets/images/workspace/glob-image.png'
import heroGlobJpg from '@/assets/images/workspace/hero-glob.jpg'

const Stats = () => {
  return (
    <section className="relative overflow-hidden pb-20 md:pb-25 lg:pb-46">
      <div className="container">
        <div className="mb-2 text-center">
          <span className="border-default-200 text-default-800 mb-3.5 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Primeros pasos documentados</span>
          <h2 className="text-default-900 text-3xl font-medium md:text-4xl lg:text-5xl">
            Tu primera factura
            <br />
            aceptada en ~30 minutos
          </h2>
        </div>

        <div className="relative z-20 mb-10 flex flex-col items-center justify-center">
          <div className="relative items-center md:inline-flex">
            <h3 className="text-primary-1 ms-8 text-4xl leading-none font-black tracking-normal md:ms-0 md:text-[100px] lg:text-[120px]">3</h3>

            <div className="-inset-e-12 mt-1 rounded-2xl bg-white px-2 py-2 whitespace-nowrap shadow-xl md:absolute md:top-22 md:-right-30 md:rotate-6 md:px-5">
              <p className="text-default-800 text-xs font-bold md:text-sm">pasos hasta tu primera factura</p>
            </div>
          </div>
        </div>

        <div className="relative z-20 mx-auto mb-12 grid max-w-4xl grid-cols-1 gap-3.5 md:mb-16 md:grid-cols-3 md:gap-5">
          {quickStartSteps.map((step, index) => (
            <div key={step.title} className="border-default-200 flex flex-col items-start rounded-2xl border bg-white p-5 text-left shadow-sm md:p-6">
              <div className="flex w-full items-center justify-between">
                <span className="bg-brand-soft text-brand-dark inline-flex size-10 items-center justify-center rounded-xl">
                  <Icon icon={step.icon} className="size-5" />
                </span>
                <span className="font-mono text-xs font-semibold text-default-300">0{index + 1}</span>
              </div>
              <h3 className="text-default-900 mt-4 text-base font-semibold md:text-lg">{step.title}</h3>
              <p className="text-default-500 mt-1.5 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href={`${DOCS_URL}primeros-pasos`} target="_blank" rel="noopener noreferrer" className="text-brand-dark inline-flex items-center gap-1.5 text-sm font-semibold hover:underline md:text-base">
            Ver primeros pasos en la documentación
            <Icon icon="tabler:arrow-right" className="size-4" />
          </a>
        </div>

        <div className="relative mx-auto mt-10 flex h-100 flex-col items-center justify-start md:mt-14 md:h-138">
          <Image src={glob} alt="Glob" className="hidden w-full object-cover" />

          <div className="bg-body-bg h-full w-full overflow-hidden">
            <div className="mix-blend-darken bg-body-bg relative z-20 h-75 overflow-hidden md:h-125 lg:h-200">
              <video autoPlay loop muted playsInline className="absolute -inset-300 z-[-100] m-auto size-full bg-cover bg-center object-cover" style={{ backgroundImage: `url(${heroGlobJpg.src})` }}>
                <source src="/assets/videos/hero-glob.mp4" type="video/mp4" />
              </video>
            </div>
            <Image src={cloud06} alt="Decoration" className="absolute -inset-s-20 inset-e-0 top-auto bottom-40 z-20 h-40 w-full md:bottom-30 md:h-62.5 lg:bottom-2" />
            <Image src={cloud01} alt="Decoration Image" className="absolute -inset-s-7.5 inset-e-0 top-auto bottom-20 z-20 w-full md:-bottom-25 md:h-112 lg:-bottom-50" />
            <Image src={cloud01} alt="Decoration Image" className="absolute inset-s-auto -inset-e-25 top-auto bottom-3 z-20 h-75 w-full md:-bottom-5 lg:-inset-e-62.5 lg:-bottom-25 lg:h-112" />
          </div>

          <div className="z-40 mx-auto -mt-50 grid grid-cols-2 items-start gap-6 text-center md:-mt-60 md:w-3xl md:grid-cols-3 lg:-mt-0 lg:gap-17.5">
            <div className="flex flex-col items-center">
              <div className="flex items-baseline gap-1">
                <h3 className="text-default-900 text-3xl font-medium tracking-normal md:text-5xl lg:text-7xl">1</h3>
                <span className="text-primary-6 text-2xl font-medium md:text-4xl lg:text-5xl">SetDocument</span>
              </div>
              <p className="text-default-800 mt-2 text-sm leading-tight font-semibold md:text-lg">para reportar el documento</p>
            </div>

            <div className="flex flex-col items-center">
              <h3 className="text-default-900 text-3xl font-medium tracking-normal md:text-5xl lg:text-7xl">2</h3>
              <p className="text-default-800 mt-2 text-sm leading-tight font-semibold md:text-lg">pasos: reportar y consultar</p>
            </div>

            <div className="col-span-2 flex flex-col items-center md:col-span-1">
              <div className="flex items-baseline gap-1">
                <h3 className="text-default-900 text-3xl font-medium tracking-normal md:text-5xl lg:text-7xl">0</h3>
                <span className="text-primary-3 text-2xl font-medium md:text-4xl lg:text-5xl">validez fiscal</span>
              </div>
              <p className="text-default-800 mt-2 text-sm leading-tight font-semibold md:text-lg">en el ambiente Demo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
