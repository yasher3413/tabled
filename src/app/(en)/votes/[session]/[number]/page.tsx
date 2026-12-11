import { allVoteParams } from "@/lib/queries"
import { VoteView, voteMetadata, type VoteParams } from "@/views/vote"

export function generateStaticParams(): VoteParams[] {
  return allVoteParams("current")
}

export async function generateMetadata({ params }: { params: Promise<VoteParams> }) {
  const { session, number } = await params
  return voteMetadata("en", session, number)
}

export default async function Page({ params }: { params: Promise<VoteParams> }) {
  const { session, number } = await params
  return <VoteView locale="en" session={session} number={number} />
}
