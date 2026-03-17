<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
    <v-col md="4">
      <v-row dense>
        <v-col md="9">
          <BaseSelect :label="$t('group')" v-model="modelSearch.GROUP" :lstData="dataSearchList.groupList" item-text="NM" item-value="PK" :text_all="$t('all')"/>
        </v-col>
        <v-col md="3" class="d-flex justify-center">
          <BaseCheckbox :label="$t('map')" v-model="modelSearch.MAP_YN" true-value="Y" false-value="ALL" />
        </v-col>
        <v-col md="9">
          <BaseInput :label="$t('style')" v-model="modelSearch.STYLE"/>
        </v-col>
        <v-col md="3" class="d-flex justify-center">
          <BaseButton icon_type="search" @onclick="onClick('search')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdSearch"
            :max_height="690"
            :header="headerList.grdSearch"
            sel_procedure="SP_SEL_4000050TAB2_S"
            :filter_paras="[
              this.modelSearch.GROUP,
              this.modelSearch.STYLE,
              this.modelSearch.MAP_YN,
            ]"
            @cellClick="onClick('grdSearchClick')"
          />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="8">
      <v-row class="pt-1" dense>
        <v-col md="12" class="d-flex justify-end">
          <BaseButton icon_type="new" @onclick="onClick('new')"/>
          <BaseButton icon_type="delete" @onclick="onClick('delete')"/>
          <BaseButton icon_type="save" @onclick="onClick('save')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdMaster"
            select_mode="MultipleHideBox"
            :max_height="730"
            :header="headerList.grdMaster"
            sel_procedure="SP_SEL_4000050TAB2_M"
            upd_procedure="SP_UPD_4000050TAB2_M"
            :filter_paras="[
              this.modelMaster.PK,
            ]"
            :update_paras="[
              'PK',
              'TLG_IT_STITEM_PK',
              'SEQ',
              'TLG_PB_PROCESS_PK',
              'PROCESS_ID',
              'PROCESS_NAME',
              'PROCESS_TYPE',
              'DESCRIPTION',
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <ProcessDialog ref="refProcess" @callBackData="callBackProcess" />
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
    ProcessDialog: () => import("@/components/dialog/ProcessDialog"),
  },
  data: () => ({
    headerList:{
      grdSearch: [],
      grdMaster: [],
    },
    dataSearchList: {
      groupList: [],
    },
    modelSearch: {
      GROUP: null,
      STYLE: null,
      MAP_YN: "Y",
    },
    dataMasterList: {
      processTypeList: [],
    },
    modelMaster: {
      PK: null,
    }
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
  },
  mounted() {
  },
  watch: {
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "searchMaster":
          this.$refs.grdMaster.loadData();
          break;
        case "grdSearchClick":
          this.modelMaster.PK = this.$refs.grdSearch.selectedDatas[0].PK;
          this.onClick("searchMaster");
          break;
        case "new":
          if(this.modelMaster.PK){
            this.$refs.refProcess.dialogIsShow = true;
          }
          else{
            this.showNotification("danger", this.$t("warning"), this.$t("please_select_a_saved_process"));
          }
          break;
        case "save":
          this.$refs.grdMaster.saveData();
          break;
        case "delete":
            this.$refs.grdMaster.deleteRows();
          break;
      }
    },

    callBackProcess(data){
      this.$refs.grdMaster.addRowStruct({
        TLG_IT_STITEM_PK: this.modelMaster.PK,
        SEQ: this.$refs.grdMaster.dataList.length + 1,
        TLG_PB_PROCESS_PK: data.PK,
        PROCESS_ID: data.PROCESS_ID,
        PROCESS_NAME: data.PROCESS_NAME,
        PROCESS_TYPE: data.PROCESS_TYPE,
        DESCRIPTION: data.DESCRIPTION,
      });
    },
    
    async initDataList(){
      this.dataMasterList.processTypeList = await this._getDataList("SP_LST_4000050", ["PROCESS_TYPE"]);
    },
    
    async initHeaderList(){
      this.headerList.grdSearch =
      [
        {
          dataField: "ITEM_CODE",
          caption: this.$t("style_color"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("style_name"),
          allowEditing: false,
        },
      ];
      
      this.headerList.grdMaster =
      [
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          dataType: "number",
          formatFloat: 0,
          allowEditing: false,
        },
        {
          dataField: "PROCESS_ID",
          caption: this.$t("process_id"),
          allowEditing: false,
        },
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
          allowEditing: false,
        },
        {
          dataField: "PROCESS_TYPE",
          caption: this.$t("process_type"),
          lookup: {
            dataSource: this.dataMasterList.processTypeList,
            valueExpr: "PK",
            displayExpr: "NM",
          },
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
        },
      ];
    },
  },
};
</script>