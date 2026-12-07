import { useEffect } from 'react';
import { settledTips } from '../domain/tips/settledTips';
import { closedTipsState } from '../state/closedTipsState';
import { closeTips } from '../state/closeTips';
import { useTipFacts } from '../state/useTipFacts';
import { useValueStore } from '../state/useValueStore';

export function TipsKeeper(): null {
  const facts = useTipFacts();
  const closed = useValueStore(closedTipsState);
  useEffect(() => {
    closeTips(settledTips(facts));
  }, [facts, closed]);
  return null;
}
