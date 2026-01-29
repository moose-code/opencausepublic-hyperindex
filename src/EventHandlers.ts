import {
  CampaignVaultFactory,
  CampaignNativeVault,
  type VaultCreated,
  type DonationReceived,
  type WithdrawalExecuted,
} from "generated";

// Register dynamic vault contracts when VaultCreated is emitted
CampaignVaultFactory.VaultCreated.contractRegister(({ event, context }) => {
  context.addCampaignNativeVault(event.params.vault);
});

// Handler for VaultCreated events
CampaignVaultFactory.VaultCreated.handler(async ({ event, context }) => {
  const entity: VaultCreated = {
    id: `${event.chainId}-${event.transaction.hash}-${event.logIndex}`,
    campaignId: event.params.campaignId,
    assetId: event.params.assetId,
    vault: event.params.vault,
    isNative: event.params.isNative,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
  };

  context.VaultCreated.set(entity);
});

// Handler for DonationReceived events
CampaignNativeVault.DonationReceived.handler(async ({ event, context }) => {
  const entity: DonationReceived = {
    id: `${event.chainId}-${event.transaction.hash}-${event.logIndex}`,
    campaignId: event.params.campaignId,
    intentId: event.params.intentId,
    donor: event.params.donor,
    amount: event.params.amount,
    eventTimestamp: event.params.timestamp,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
  };

  context.DonationReceived.set(entity);
});

// Handler for WithdrawalExecuted events
CampaignNativeVault.WithdrawalExecuted.handler(async ({ event, context }) => {
  const entity: WithdrawalExecuted = {
    id: `${event.chainId}-${event.transaction.hash}-${event.logIndex}`,
    campaignId: event.params.campaignId,
    to: event.params.to,
    amount: event.params.amount,
    withdrawalId: event.params.withdrawalId,
    eventTimestamp: event.params.timestamp,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
  };

  context.WithdrawalExecuted.set(entity);
});
