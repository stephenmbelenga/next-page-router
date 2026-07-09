import CabinView from "@/components/CabinView";
import { getCabin } from "@/lib/data-service";
import Head from "next/head";
import { useRouter } from "next/router";

// Dynamically Generated (SSR)
export async function getServerSideProps({ params }) {
  const cabin = await getCabin(params.cabinId);

  return { props: { cabin } };
}

// This Can Be Done in SSG with:
// getStaticPaths + getStaticProps

function Cabins({ cabin }) {
  /*const router = useRouter()
  const id = router.query.cabinId
    < title > Cabin # { id}</> CAN BE USED AS TITLE*/
  return (
    <>
      <Head>
        <title>Cabin #{cabin.name}</title>
      </Head>
      <div className="max-w-6xl mx-auto mt-10">
        <CabinView cabin={cabin} />
      </div>
    </>
  );
}

export default Cabins;
