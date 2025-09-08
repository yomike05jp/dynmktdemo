"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"

interface MarketData {
  price: number
  change: number
  changePercent: number
}

export default function MarketBreakdownPage() {
  const [marketData, setMarketData] = useState<MarketData>({
    price: 6387.96,
    change: -23.64,
    changePercent: -0.37,
  })
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())

  const fetchMarketData = () => {
    setIsRefreshing(true)
    // Simulate market data changes
    const randomChange = (Math.random() - 0.5) * 2 // -1 to 1
    const newPrice = 6387.96 + randomChange * 50
    const newChangePercent = randomChange * 2

    setMarketData({
      price: newPrice,
      change: newPrice - 6387.96,
      changePercent: newChangePercent,
    })

    setLastRefresh(new Date())
    setTimeout(() => setIsRefreshing(false), 500) // Brief loading state
  }

  useEffect(() => {
    const interval = setInterval(() => {
      fetchMarketData()
    }, 300000) // Update every 5 minutes

    return () => clearInterval(interval)
  }, [])

  const getMarketCondition = (changePercent: number) => {
    if (changePercent >= 1.0) return "S&P 500 +1% or higher"
    if (changePercent >= 0.5) return "S&P 500 +0.5% to +0.99%"
    if (changePercent >= 0) return "S&P 500 0% to +0.49%"
    return "S&P 500 Below 0%"
  }

  const getConditionColor = (changePercent: number) => {
    if (changePercent >= 1.0) return "bg-green-600"
    if (changePercent >= 0.5) return "bg-green-400"
    if (changePercent >= 0) return "bg-yellow-400"
    return "bg-red-500"
  }

  const getBannerImage = (changePercent: number) => {
    if (changePercent < 0)
      return "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-down-HSOWfx4BDUF2Njz0x28jqjwC5ibBWp.gif" // down banner GIF
    if (changePercent >= 1.0)
      return "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-up2-EUgjTaV1NUy6GREKsyr96E5MVLadEg.gif" // up2 banner GIF
    if (changePercent >= 0.5)
      return "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-up3-B3yzY2mcCPtY1OSgdbYi8BciOyWSf8.gif" // up3 banner GIF (was up1)
    return "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-up1-yfIUcnB07K3OZXNoXgNDcMZOeqOGmI.gif" // up1 banner GIF (was up3) for 0-0.49%
  }

  const formatTimestamp = (date: Date) => {
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Northern Trust Dynamic Market | Creative Breakdown Key
          </h1>
        </div>

        {/* Live Data Section */}
        <Card className="border-2 border-border">
          <CardHeader className="pb-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">LIVE DATA</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchMarketData}
                disabled={isRefreshing}
                className="flex items-center gap-2 bg-transparent w-fit"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="space-y-1">
                <div className="text-xs font-medium text-muted-foreground">TICKER</div>
                <div className="text-sm font-bold">S&P 500 INDEX</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-medium text-muted-foreground">CURRENT PRICE</div>
                <div className="text-lg font-bold">${marketData.price.toFixed(2)}</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-medium text-muted-foreground">% CHANGE</div>
                <div
                  className={`text-lg font-bold ${marketData.changePercent >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {marketData.changePercent >= 0 ? "+" : ""}
                  {marketData.changePercent.toFixed(2)}%
                </div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground text-center pt-2 border-t">
              Last refreshed: {formatTimestamp(lastRefresh)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="text-lg">LIVE MARKET CONDITION:</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded ${getConditionColor(marketData.changePercent)}`}></div>
              <span className="font-bold text-base md:text-lg">{getMarketCondition(marketData.changePercent)}</span>
            </div>

            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                When testing the ad tag, confirm you see the creative mapped to the S&P 500's current daily percent
                change to verify the dynamic creative is serving correctly.
              </p>
              <p>
                The default creative for after hours and weekends is based on the closing price at the end of each
                business day and Fridays for the weekend creative.
              </p>
              <p className="font-medium text-amber-600">
                Note: Live market data has a 10-minute delay which may cause discrepancies between the live market price
                and ad tag display.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Live Ad Tag</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* S&P 500 Indicator */}
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <div className={`w-6 h-6 rounded ${getConditionColor(marketData.changePercent)}`}></div>
              <span className="font-bold text-base">{getMarketCondition(marketData.changePercent)}</span>
              <Badge variant="secondary" className="ml-auto">
                LIVE
              </Badge>
            </div>

            {/* Ad Tag iframe */}
            <div>
              <div className="text-xs text-muted-foreground mb-4">970x250 Banner Space:</div>
              <div className="w-full overflow-x-auto">
                <div className="min-w-[970px] h-[250px] border rounded-lg overflow-hidden">
                  <iframe
                    src="/ad-tag.html"
                    width="970"
                    height="250"
                    frameBorder="0"
                    scrolling="no"
                    className="w-full h-full"
                    title="Dynamic Market Ad"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Conditions Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Market Condition Creative Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                {
                  condition: "S&P 500 +1% or higher",
                  color: "bg-green-600",
                  image:
                    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-up2-EUgjTaV1NUy6GREKsyr96E5MVLadEg.gif",
                  description: "GREATER IS ELEVATING THE FAMILY NAME TO GREATER HEIGHTS",
                },
                {
                  condition: "S&P 500 Below 0%",
                  color: "bg-red-500",
                  image:
                    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-down-HSOWfx4BDUF2Njz0x28jqjwC5ibBWp.gif",
                  description: "7 IN 10 WEALTHY FAMILIES LOSE THEIR FORTUNE BY THE SECOND GENERATION",
                },
                {
                  condition: "S&P 500 0% to +0.49%",
                  color: "bg-yellow-400",
                  image:
                    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-up1-yfIUcnB07K3OZXNoXgNDcMZOeqOGmI.gif",
                  description: "GREATER IS ELEVATING THE FAMILY NAME INTO AN ICON",
                },
                {
                  condition: "S&P 500 +0.5% to +0.99%",
                  color: "bg-green-400",
                  image:
                    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/northerntrust-up3-B3yzY2mcCPtY1OSgdbYi8BciOyWSf8.gif",
                  description: "GREATER IS TRANSFORMING SHARED VALUES INTO SHARES",
                },
              ].map((item, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <div className={`w-4 h-4 rounded ${item.color}`}></div>
                    <span className="font-medium text-sm md:text-base">{item.condition}</span>
                    {getMarketCondition(marketData.changePercent) === item.condition && (
                      <Badge variant="secondary" className="ml-auto">
                        CURRENT
                      </Badge>
                    )}
                  </div>
                  <div className="border rounded-lg overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={`Northern Trust banner: ${item.description}`}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
