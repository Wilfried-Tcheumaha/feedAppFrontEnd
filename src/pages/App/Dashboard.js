import React, { useEffect, useContext, useState } from "react";

import { AppContext } from "../../context/applicationContext";
import LoadingIndicator from "../../components/LoadingIndicator";

import { getOthersFeedsApi } from "../../util/ApiUtil";

import MyProfile from "../../components/MyProfile";

import AddFeed from "../../components/AddFeed";

const Dashboard = () => {
  const appContext = useContext(AppContext);
  const token = appContext.getSession();
  const userData = appContext.getUserData();

  const [feedsData, setFeedsData] = useState([]);
  const [pageNumber, setPageNumber] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const getOthersFeeds = async (loadPageNumber) => {
    // if the page number is 0, then set the the feeddata to an empty array
    if (loadPageNumber === 0) {
      setFeedsData([]);
    }
// Now let's call the getOthersFeedsApi which get all the feeds posted by others
    const apiResponse = await getOthersFeedsApi(token, loadPageNumber);

    console.log(apiResponse);
// the feeds are loaded successfully the status is 1
    if (apiResponse.status === 1) {
      // we have declared a new array
      let feedsDataNew = [];
      // if the loadpagenumber is not 0 then the feedsDataNew is set to the current value of feeData
      if (loadPageNumber !== 0) {
        feedsDataNew = feedsData;
      }

      // use the spread operator to load the array content from the api response
      feedsDataNew.push(...apiResponse.payLoad.content);
      setFeedsData(feedsDataNew);
// increment the page number if the current page has already loaded with 5 feeds
      setPageNumber(loadPageNumber + 1);

      // if the loadpagenumber +1 is equal to the number of pages 
      // then has
      if (loadPageNumber + 1 === apiResponse.payLoad.totalPages) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }
    }
  };
  useEffect(() => {
    document.title = "Home | Feed App";
    getOthersFeeds(0);
  }, []);

  if (!userData) {
    return <LoadingIndicator />;
}

  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-12 mx-0 md:mx-12 w-2xl container px-2 mx-auto">
    {/* {#MyProfile Component} */}
    <MyProfile />
    <article>
      {/* {#AddFeed Component} */}
      <AddFeed />
      {/* {#FeedCard Component} */}
    </article>
</main>
);
};

export default Dashboard;