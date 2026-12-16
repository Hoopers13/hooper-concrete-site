interface KeywordChallengesSectionProps {
  keyword: string
  painPoints: string[]
  benefits: string[]
}

export function KeywordChallengesSection({
  keyword,
  painPoints,
  benefits,
}: KeywordChallengesSectionProps) {
  if (painPoints.length === 0 && benefits.length === 0) return null

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Common {keyword} Challenges We Solve</h2>
      {painPoints.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          {painPoints.slice(0, 4).map((painPoint, index) => (
            <div key={index} className="bg-red-50 border-l-4 border-red-400 p-4">
              <h3 className="text-sm font-medium text-red-800">Challenge</h3>
              <p className="mt-1 text-sm text-red-700">{painPoint}</p>
            </div>
          ))}
        </div>
      )}
      {benefits.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-4">How we solve it</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.slice(0, 4).map((benefit, index) => (
              <div key={index} className="bg-green-50 border-l-4 border-green-400 p-4">
                <p className="text-sm font-medium text-green-800">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
