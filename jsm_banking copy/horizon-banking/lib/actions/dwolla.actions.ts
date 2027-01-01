"use server";

import { Client } from "dwolla-v2";

const getEnvironment = (): "production" | "sandbox" => {
  const environment = process.env.DWOLLA_ENV;

  if (environment === "production") return "production";
  return "sandbox";
};

const getDwollaClient = () => {
  const key = process.env.DWOLLA_KEY;
  const secret = process.env.DWOLLA_SECRET;

  if (!key || !secret) {
    return null;
  }

  return new Client({
    environment: getEnvironment(),
    key,
    secret,
  });
};

// Create a Dwolla Funding Source using a Plaid Processor Token
export const createFundingSource = async (
  options: CreateFundingSourceOptions
) => {
  try {
    const dwollaClient = getDwollaClient();

    if (!dwollaClient) {
      throw new Error("Dwolla credentials are not configured.");
    }

    return await dwollaClient
      .post(`customers/${options.customerId}/funding-sources`, {
        name: options.fundingSourceName,
        plaidToken: options.plaidToken,
      })
      .then((res) => res.headers.get("location"));
  } catch (err) {
    console.error("Creating a Funding Source Failed: ", err);
  }
};

export const createOnDemandAuthorization = async () => {
  try {
    const dwollaClient = getDwollaClient();

    if (!dwollaClient) {
      throw new Error("Dwolla credentials are not configured.");
    }

    const onDemandAuthorization = await dwollaClient.post(
      "on-demand-authorizations"
    );
    const authLink = onDemandAuthorization.body._links;
    return authLink;
  } catch (err) {
    console.error("Creating an On Demand Authorization Failed: ", err);
  }
};

export const createDwollaCustomer = async (
  newCustomer: NewDwollaCustomerParams
) => {
  try {
    const dwollaClient = getDwollaClient();

    if (!dwollaClient) {
      throw new Error("Dwolla credentials are not configured.");
    }

    return await dwollaClient
      .post("customers", newCustomer)
      .then((res) => res.headers.get("location"));
  } catch (err: any) {
    console.error("Creating a Dwolla Customer Failed: ", err);

    const embeddedErrors = err?.body?._embedded?.errors;
    const stateError = Array.isArray(embeddedErrors)
      ? embeddedErrors.find((item: any) => item.path === '/state')
      : null;

    if (stateError) {
      throw new Error("State must be a 2-letter abbreviation, such as NY or CA.");
    }

    throw err;
  }
};

export const createTransfer = async ({
  sourceFundingSourceUrl,
  destinationFundingSourceUrl,
  amount,
}: TransferParams) => {
  try {
    const dwollaClient = getDwollaClient();

    if (!dwollaClient) {
      throw new Error("Dwolla credentials are not configured.");
    }

    const requestBody = {
      _links: {
        source: {
          href: sourceFundingSourceUrl,
        },
        destination: {
          href: destinationFundingSourceUrl,
        },
      },
      amount: {
        currency: "USD",
        value: amount,
      },
    };
    return await dwollaClient
      .post("transfers", requestBody)
      .then((res) => res.headers.get("location"));
  } catch (err) {
    console.error("Transfer fund failed: ", err);
  }
};

export const addFundingSource = async ({
  dwollaCustomerId,
  processorToken,
  bankName,
}: AddFundingSourceParams) => {
  try {
    // create dwolla auth link
    const dwollaAuthLinks = await createOnDemandAuthorization();

    // add funding source to the dwolla customer & get the funding source url
    const fundingSourceOptions = {
      customerId: dwollaCustomerId,
      fundingSourceName: bankName,
      plaidToken: processorToken,
      _links: dwollaAuthLinks,
    };
    return await createFundingSource(fundingSourceOptions);
  } catch (err) {
    console.error("Transfer fund failed: ", err);
  }
};
