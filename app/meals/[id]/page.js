export default async function MealPage({ params }) {
  const { id } = await params;

  return (
    <>
      <h1>Meal</h1>
      <p>meal id: '{id}'</p>
    </>
  );
}
