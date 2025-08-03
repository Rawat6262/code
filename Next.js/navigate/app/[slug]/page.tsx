type user ={
  params:Promise<{slug:string}>
}
async function page({params}:user) {
  let{slug} = await params;
  return (
    <div>page {slug}</div>
  )
}

export default page