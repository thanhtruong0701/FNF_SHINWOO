<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="8">
      <BaseInput :label="$t('defect_name')" v-model="modelSearch.DEFECT"/>
    </v-col>
    <v-col md="1" class="d-flex justify-end">
      <BaseCheckbox :label="$t('used')" v-model="modelSearch.USED_YN" true-value="Y" false-value="N"/>
    </v-col>
    <v-col md="3" class="d-flex justify-end">
      <BaseButton icon_type="search" @onclick="onClick('search')"/>
      <BaseButton icon_type="new" @onclick="onClick('new')"/>
      <BaseButton icon_type="delete" @onclick="onClick('delete')"/>
      <BaseButton icon_type="save" @onclick="onClick('save')"/>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdData"
        :max_height="800"
        :header="headerList.grdData"
        sel_procedure="SP_SEL_4000010"
        upd_procedure="SP_UPD_4000010"
        :filter_paras="[
          this.modelSearch.DEFECT,
          this.modelSearch.USED_YN
        ]"
        :update_paras="[
          'PK',
          'TYPE_ID',
          'TYPE_NAME',
          'F_NAME_01',
          'F_NAME_02',
          'IN_TYPE',
          'USE_YN',
          'COMMON_YN',
          'TLG_PB_WORK_PROCESS_PK',
          'WP_NAME',
        ]"
        @cellClick="onClick('grdDataClick')"
        @cellDblClick="grdDataDblClick"
      />
    </v-col>
  </v-row>
  <WorkProcessDialog ref="refWorkProcess" @callBackData="callBackWorkProcess" />
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  components: {
    WorkProcessDialog: () => import("@/components/dialog/WorkProcessDialog"),
  },
  data: () => ({
    headerList:{
      grdData: [],
    },
    modelSearch: {
      DEFECT: null,
      USED_YN: "Y",
    },
    modelMaster: {
      PK: null,
    }
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModel();
  },
  mounted() {
  },
  watch: {
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "search":
          this.$refs.grdData.loadData();
          break;
        case "grdDataClick":
          this.modelMaster.PK = this.$refs.grdData.selectedDatas[0].PK;
          break;
        case "new":
          this.$refs.grdData.addRowStruct({
            PK: null,
          });
          break;
        case "save":
          this.$refs.grdData.saveData();
          break;
        case "delete":
            this.$refs.grdData.deleteRows();
          break;
      }
    },
    
    grdDataDblClick(e) {
      if (e.column.dataField == "WP_NAME") {
        this.$refs.refWorkProcess.dialogIsShow = true;
      }
    },

    callBackWorkProcess(data){
      this.$refs.grdData.setCellSelected("TLG_PB_WORK_PROCESS_PK", data.PK);
      this.$refs.grdData.setCellSelected("WP_NAME", data.WP_NAME);
    },

    async initHeaderList(){
      this.headerList.grdData =
      [
        {
          dataField: "TYPE_ID",
          caption: this.$t("type_id"),
        },
        {
          dataField: "TYPE_NAME",
          caption: this.$t("type_name"),
        },
        {
          dataField: "F_NAME_01",
          caption: this.$t("name_vie"),
        },
        {
          dataField: "F_NAME_02",
          caption: this.$t("name_kor"),
        },
        {
          dataField: "USE_YN",
          caption: this.$t("used"),
          dataType:"checkbox",
        },
        {
          dataField: "COMMON_YN",
          caption: this.$t("common"),
          dataType:"checkbox",
        },
        {
          dataField: "WP_NAME",
          caption: this.$t("work_process"),
        },
      ];
    },

    async initDataList(){
    },

    async initModel(){
    },
  },
};
</script>