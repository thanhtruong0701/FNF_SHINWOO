<template>
<v-container fluid v-resize="onResize">

  <v-row class="pt-1" dense>
    <v-col md="3">
      <v-row class="pt-1" dense>
        <v-col md="9">
          <BaseInput :label="$t('defect_name')" v-model="modelSearch.DEFECT"/>
        </v-col>
        <v-col md="3" class="d-flex justify-center">
          <BaseButton icon_type="search" @onclick="onClick('search')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdSearch"
            :max_height="800"
            :header="headerList.grdSearch"
            sel_procedure="SP_SEL_4000020_S"
            :filter_paras="[
              this.modelSearch.DEFECT,
            ]"
            @cellClick="onClick('grdSearchClick')"
          />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="9">
      <v-row class="pt-1" dense>
        <v-col md="3">
          <BaseInput :label="$t('defect_id')" v-model="modelSearchMaster.DEFECT_ID"/>
        </v-col>
        <v-col md="4">
          <BaseInput :label="$t('defect_name')" v-model="modelSearchMaster.DEFECT_NAME"/>
        </v-col>
        <v-col md="5" class="d-flex justify-end">
          <BaseButton icon_type="search" @onclick="onClick('searchMaster')"/>
          <BaseButton icon_type="new" @onclick="onClick('new')"/>
          <BaseButton icon_type="delete" @onclick="onClick('delete')"/>
          <BaseButton icon_type="save" @onclick="onClick('save')"/>
          <BaseButton icon_type="excel" @onclick="onClick('excel')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView
            ref="grdMaster"
            :max_height="800"
            :header="headerList.grdMaster"
            sel_procedure="SP_SEL_4000020_M"
            upd_procedure="SP_UPD_4000020_M"
            :filter_paras="[
              this.modelMaster.TLG_QC_DEFECT_TYPE_PK,
              this.modelSearchMaster.DEFECT_ID,
              this.modelSearchMaster.DEFECT_NAME,
            ]"
            :update_paras="[
              'PK',
              'TLG_QC_DEFECT_TYPE_PK',
              'DEFECT_ID',
              'DEFECT_NAME',
              'F_NAME_01',
              'F_NAME_02',
              'USE_YN',
              'DEDUCT_QTY',
              'DEFECT_QTY',
              'SEQ'
            ]"
          />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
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
  },
  data: () => ({
    headerList:{
      grdSearch: [],
      grdMaster: [],
    },
    modelSearch: {
      DEFECT: null,
    },
    modelSearchMaster: {
      DEFECT_ID: null,
      DEFECT_NAME: null,
    },
    modelMaster: {
      TLG_QC_DEFECT_TYPE_PK: null,
      TYPE_NAME: null,
    }
  }),
  async created() {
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
          this.modelMaster.TLG_QC_DEFECT_TYPE_PK = this.$refs.grdSearch.selectedDatas[0].PK;
          this.modelMaster.TYPE_NAME = this.$refs.grdSearch.selectedDatas[0].TYPE_NAME;
          this.onClick("searchMaster");
          break;
        case "new": 
          let seq = this.$refs.grdMaster.length ;
          this.$refs.grdMaster.addRowStruct({
            TLG_QC_DEFECT_TYPE_PK: this.modelMaster.TLG_QC_DEFECT_TYPE_PK,
            TYPE_NAME: this.modelMaster.TYPE_NAME,
            USE_YN: "Y",
            SEQ: seq + 1,
          });
          break;
        case "save":
          this.$refs.grdMaster.saveData();
          break;
        case "delete":
            this.$refs.grdMaster.deleteRows();
          break;
        case "excel":
          this.$refs.grdMaster.exportToExcelDefault();
          break;
      }
    },
    
    async initHeaderList(){
      this.headerList.grdSearch = [ 
        { dataField: "TYPE_ID", caption: this.$t("defect_id"), },
        { dataField: "TYPE_NAME", caption: this.$t("defect_name"), },
      ];
      
      this.headerList.grdMaster = [
        { dataField: "SEQ", caption: this.$t("seq"), dataType: "number", formatFloat: 0, },
        { dataField: "TYPE_NAME", caption: this.$t("defect_type"), allowEditing: false, },
        { dataField: "DEFECT_ID", caption: this.$t("defect_id"), },
        { dataField: "DEFECT_NAME", caption: this.$t("defect_en"), },
        { dataField: "F_NAME_01", caption: this.$t("defect_vn"), },
        { dataField: "F_NAME_02", caption: this.$t("defect_kor"), },
        { dataField: "USE_YN", caption: this.$t("active"), dataType:"checkbox", },
        { dataField: "DEDUCT_QTY", caption: this.$t("deduct_qty"), dataType: "number", formatFloat: 2, },
        { dataField: "DEFECT_QTY", caption: this.$t("defect_qty"), dataType: "number", formatFloat: 2, },
      ];
    },
  },
};
</script>