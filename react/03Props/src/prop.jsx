function Profile() {
  return (
    <img
      src="https://images.pexels.com/photos/27428103/pexels-photo-27428103/free-photo-of-a-woman-in-a-sports-uniform-posing-for-a-photo.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
      alt="Katherine Johnson"
    />
  );
}

export default function Gallery({first,second,third}) {
 
  return (
    <section className="bg-gray-500">
      <h1>Amazing scientists</h1>
      <Profile />
      <h1>{first}</h1>
      <Profile />
      <h1>{second}</h1>
      <Profile />
      <h1>{third}</h1>
    </section>
  );
}