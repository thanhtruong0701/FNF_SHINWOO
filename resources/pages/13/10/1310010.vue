<template>
  <v-container fluid class="px-1 pt-1" v-resize="onResize">
    <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,90)" :percentHeight="98">
      <GwGridLayout colspan="2" dense colsPerRow="12" @callBackHeight="gridHeight1 = _calculateHeight($event,80)" :percentHeight="95">
        <div colspan="12">filter</div>
      </GwGridLayout>

      <GwGridLayout colspan="8" dense colsPerRow="12" @callBackHeight="gridHeight2 = _calculateHeight($event,92)" :percentHeight="95">
        <span colspan="8" class="font-weight-bold blue--text text-decoration-underline">{{ $t('my_task') }}</span>

        <GwFlexBox colspan="4"  class="py-1" justify="end">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="getMyTask"/>
            <BaseButton icon_type="add" :btn_text="$t('new_application')" :disabled="isProcessing" @onclick="onAdd"/>
        </GwFlexBox>

        <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
            :height="gridHeight2" :header="header" :id="'idGrid'"  
            @cellDblClick="cellDblClick"
            :rowsheight="100" 
        ></BaseGridView>

      </GwGridLayout>

      <GwGridLayout colspan="2" dense colsPerRow="12" @callBackHeight="gridHeight3 = _calculateHeight($event,80)" :percentHeight="95">
        <div colspan="12">summary or some infomation</div>
      </GwGridLayout>
    </GwGridLayout>

    <ApplicationDialog ref="application" :pk="doc_pk"></ApplicationDialog>
  </v-container>
</template>






<script>

  import moment from "moment";
  import ApplicationDialog from '@/components/part/13/10/1310010_application_dialog.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      ApplicationDialog
    },

    data: () => ({
      gridHeight: 0,
      gridHeight1: 0,
      gridHeight2: 0,
      gridHeight3: 0,

      doc_pk: null,

      header:[],

      dsoMyTask:{
        type: 'grid',
        selpro: 'ea_sel_1310010_get_my_task',
      },
    }),

    created() {
      this.prepareCommonData();
    },



    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight/3*2 - 15 }
    },



    mounted() {

    },


    methods:
    {
      async prepareCommonData(){
        this.header = [
          { title: ("doc_no" ) , field:"DOC_NO" , editable: false  , type: "", fixed: true, width: 200},
          { title: ("title" ) , field:"TITLE" , editable: false  , type: "", width: 200},
          { title: ("approve_line" ) , field:"APPROVE_LINE" , editable: false  , type: "html", width: 200, cellsrenderer: this.cellsrenderer},
          { title: ("remark" ) , field:"REMARK" , editable: false  , type: "", width: 200},
          { title: ("CRT_BY" ) , field:"CRT_BY" , editable: false  , type: ""},
          { title: ("CRT_DT" ) , field:"CRT_DT" , editable: false  , type: "date"},
        ];
      },

      cellsrenderer(row, datafield, value, defaultHtml) {
        let html = `<div class='px-2 py-2'> ${value}</div>`;
        return html;
      },

      async onAdd(){
        this.doc_pk = null;
        this.$refs.application.dialogIsShow = true;
      },

      async getMyTask(){
        this.dsoMyTask.para = [''];
        this.$refs.idGrid.onSearch(this.dsoMyTask);
      },

      cellDblClick(data){
        this.doc_pk = data.data.PK;
        this.$refs.application.dialogIsShow = true;
      }
    }
  }
</script>