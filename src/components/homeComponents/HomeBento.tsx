import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
function HomeBento() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>ALICE Driver Check-In Bot</CardTitle>
                    <CardDescription>AI-powered bot for driver check-ins</CardDescription>
                    <CardAction>Learn More</CardAction>
                </CardHeader>
                <CardContent>
                    <p>Automates the driver check-in process, ensuring compliance and improving efficiency.</p>
                </CardContent>
                <CardFooter>
                    <p>Card Footer</p>
                </CardFooter>
            </Card>
        </div>
    );
}
export default HomeBento;