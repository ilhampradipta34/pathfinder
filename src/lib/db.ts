import neo4j, { Driver } from "neo4j-driver";
let driver: Driver | null = null;
/** Returns the shared Bolt driver. Credentials are read only from the environment. */
export function getDriver(): Driver {
  if (driver) return driver;
  const { DATABASE_URI, DATABASE_USERNAME, DATABASE_PASSWORD } = process.env;
  if (!DATABASE_URI || !DATABASE_USERNAME || !DATABASE_PASSWORD)
    throw new Error(
      "Database is not configured. Add DATABASE_URI, DATABASE_USERNAME and DATABASE_PASSWORD.",
    );
  driver = neo4j.driver(
    DATABASE_URI,
    neo4j.auth.basic(DATABASE_USERNAME, DATABASE_PASSWORD),
  );
  return driver;
}
/** Runs a read transaction and always releases its session. */
export async function readQuery<T>(
  cypher: string,
  params: Record<string, unknown> = {},
): Promise<T[]> {
  const session = getDriver().session({
    defaultAccessMode: neo4j.session.READ,
  });
  try {
    const result = await session.run(cypher, params);
    return result.records.map((record) => record.toObject() as T);
  } catch (error) {
    console.error("CognoDB query failed", error);
    throw new Error(
      "We couldn't reach the roadmap database. Please try again shortly.",
    );
  } finally {
    await session.close();
  }
}
