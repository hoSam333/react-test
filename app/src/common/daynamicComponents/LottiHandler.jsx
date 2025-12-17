import { useLottie } from "lottie-react"
import mainLoader from '../../assets/lottiFiles/Loading (1).json'
import pageLoader from '../../assets/lottiFiles/Loading 40 _ Paperplane (1).json'
import errorFile from '../../assets/lottiFiles/Error 404 Page (1).json'
import { Link } from "react-router-dom";


export default function LottiHandler({status}) {

    const { View } = useLottie({ animationData: status =='main' ? mainLoader : status =='page' ? pageLoader : errorFile  });

  return (
    <div className="h-screen flex items-center justify-center flex-col">
        <div className="w-[25%]"> {View} </div>
        <div className="text-blue-600 text-2xl text-center">
            {
                status === 'main' ? <> Loading Your Website .. wait </> :
                status === 'page' ? <> Loading Your Page </>   :
                <>
                    <p className="text-red-500"> SomeThing WentWrong 404 ( File Not foud ) </p>
                    <Link to={'/'} replace={true} className="text-blue text-xl underline"> Go Back To Home  </Link>
                </>
            }
        </div>
    </div>
  )
}
