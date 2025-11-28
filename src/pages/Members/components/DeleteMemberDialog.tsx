import { useMutation } from '@apollo/client/react'

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { User } from '@/types'

import { DELETE_USER } from '@/lib/graphql/mutations/Member'
import { LIST_MEMBERS } from '@/lib/graphql/queries/Member'

interface DeleteMemberDialogProps {
  open: boolean;
  member: User | null;
  onOpenChange: (open: boolean) => void;
}

export function DeleteMemberDialog({ open, member, onOpenChange }: DeleteMemberDialogProps) {
  const [deleteUserMutation, { loading }] = useMutation(DELETE_USER, {
    onCompleted: () => {
      onOpenChange(false)
    },
    refetchQueries: [LIST_MEMBERS],
  })

  const handledeleteUser = async () => {
    if (!member) return
    await deleteUserMutation({
      variables: {
        id: member.id,
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Remover Usuário</DialogTitle>
        </DialogHeader>
        <p className='text-sm text-muted-foreground'>
          Tem certeza que deseja remover
          <span className='font-medium'> {member?.name}</span>? Essa ação não poderá ser desfeita.
        </p>
        <DialogFooter>
          <Button variant='outline' onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button variant='destructive' onClick={handledeleteUser} disabled={loading}>
            Remover
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}