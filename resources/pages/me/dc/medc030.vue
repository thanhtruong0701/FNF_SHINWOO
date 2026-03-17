<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="1">
      <BaseDatePicker :label="$t('date_from')" v-model="modelSearch.P_FROM_DT" start/>
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('date_to')" v-model="modelSearch.P_TO_DT" default/>
    </v-col>
    <v-col md="4">
      <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM"/>
    </v-col>
    <v-col md="1" class="d-flex justify-start">
      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')"/>
    </v-col>
    <v-col md="5" class="d-flex justify-end">
      <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClick('new')"/>
      <BaseButton icon_type="new" :btn_text="$t('new_revision')" @onclick="onClick('new_revision')"/>
      <BaseButton icon_type="update" :btn_text="$t('update')" @onclick="onClick('update')"/>
      <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')"/>
    </v-col>
  </v-row>
  
  <v-row dense>
    <v-col md="12">
      <DataGridView
        ref="grdData"
        select_mode="MultipleHideBox"
        :max_height="heightGrdUser"
        sel_procedure="MES_SEL_MEDC030_01_NOCACHE"
        upd_procedure="MES_UPD_MEDC030_01_NOCACHE"
        :filter_paras="[
            modelSearch.P_FROM_DT,
            modelSearch.P_TO_DT,
            modelSearch.P_ITEM,
          ]"
        :update_paras="['PK']"
        :header="[
            {dataField: 'SEQ',caption: this.$t('no'), allowEditing: false,},
            {dataField: 'DOC_NO',caption: this.$t('doc_no'), allowEditing: false},
            {dataField: 'REVISION',caption: this.$t('revision'), allowEditing: false},
            {dataField: 'REVISION_DATE',caption: this.$t('revision_date'), allowEditing: false, dataType: 'date'},
            {dataField: 'CUSTOMER',caption: this.$t('customer'), allowEditing: false},
            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false},
            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false},
            {dataField: 'CI_MOLD',caption: this.$t('ci_mold'), allowEditing: false},   
            {dataField: 'CASTING_LINE',caption: this.$t('casting_line'), allowEditing: false},
            {dataField: 'MEMO',caption: this.$t('memo'), allowEditing: false},
            {dataField: 'FILE_NAME',caption: this.$t('file_name'), allowEditing: false},
            {dataField: 'REMARK',caption: this.$t('remark'), allowEditing: false},
          ]" 
      />
    </v-col>
  </v-row>
  <medc030-pop01 ref="refMEDC030POP01" @callBackData="callBackMEDC030POP01"/>
  </v-container>
</template> 

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    'medc030-pop01': () => import("@/pages/me/dc/medc030_pop01")
  },

  data: () => ({
    dataList: {
    },
  
    modelSearch:{
      P_FROM_DT: null,
      P_TO_DT: null,
      P_ITEM: null,
    },
  }),

  mounted() {
    this.onResize();
  },

  created() {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() {
      return this.windowHeight * 0.8;
    },
  },

  watch: {
  },

  methods: {
    onClick(pos) {
      switch (pos) {
        case "search":
          this.$refs.grdData.loadData();
          break;
        case "new":
          this.$refs.refMEDC030POP01.modelMaster.PK = null;
          this.$refs.refMEDC030POP01.dialogIsShow = true;
          break;
        case "new_revision":
          if(this.$refs.grdData.getSelectRowsData().length){
            this.$refs.refMEDC010POP01.modelMaster._rowstatus = "r";
            this.$refs.refMEDC010POP01.modelMaster.PK = this.$refs.grdData.getSelectRowsData()[0].PK;
            this.$refs.refMEDC010POP01.dialogIsShow = true;
          }
          break;
        case "update":
          if(this.$refs.grdData.getSelectRowsData().length){
            this.$refs.refMEDC010POP01.modelMaster.PK = this.$refs.grdData.getSelectRowsData()[0].PK;
            this.$refs.refMEDC010POP01.dialogIsShow = true;
          }
          break;
        case "delete":
          this.$refs.grdData.deleteRows2();
          break;
      }
    },

    async callBackMEDC030POP01() {
      this.onClick("search");
    },
  },
};
</script>
