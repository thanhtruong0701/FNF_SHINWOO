<template>
<v-container fluid v-resize="onResize" class="pa-0">
  <v-row dense>
    <v-col md="4">
      <v-row dense>
        <v-col md="5" class="pl-2">
          <BaseInput :label="$t('label_type')" v-model="modelSearch.LABEL_TYPE" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="5">
          <GwFlexBox justify="end">
            <BaseButton icon_type="search" btn_type="icon" @onclick="onClick('search')" />
          </GwFlexBox>
        </v-col>
        <v-col></v-col>
        <v-col md="12">
          <BaseGridView ref="grdSearch" :setting="true" :max_height="halfHeight + 50" :header="header.GrdSearch" selectionmode="singlerow" sel_procedure="LG_SEL_MEBS060" :filter_paras="[this.p_Pk, this.modelSearch.LABEL_TYPE]" @cellClick="onClick('grdSearchClick')" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="5" class="pl-2">
          <BaseInput :label="$t('partner')" v-model="modelMaster.PARTNER" @keyPressEnter="onClick('searchM')" />
        </v-col>
        <v-col md="5">
          <GwFlexBox justify="end">
            <BaseButton icon_type="search" btn_type="icon" @onclick="onClick('searchM')" />
          </GwFlexBox>
        </v-col>
        <v-col md="2"></v-col>
        <v-col md="12">
          <BaseGridView ref="grdPartner" :setting="true" :max_height="halfHeight_2 + 50" :header="header.GrdMaster" selectionmode="singlerow" sel_procedure="LG_SEL_MEBS060_01" :filter_paras="[this.labal_type_cd, this.modelMaster.PARTNER]" @cellClick="onClick('grdMasterClick')" @cellDblClick="onAddToMapping" />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="8" class="pt-2">
      <v-row dense>
        <v-col md="6"></v-col>
        <v-col md="6">
          <GwFlexBox justify="end">
            <BaseButton icon_type="delete" btn_type="icon" @onclick="onClick('deleteMapping')" />
            <BaseButton icon_type="save" btn_type="icon" @onclick="onClick('saveMapping')" />
          </GwFlexBox>
        </v-col>
        <BaseGridView ref="grdMapping" :setting="true" :max_height="limitHeight + 50" :header="header.GrdDetail" selectionmode="multiplerowsextended" sel_procedure="LG_SEL_MEBS060_03_NOCACHE" :filter_paras="[this.labal_type_cd]" upd_procedure="LG_UPD_MEBS060_MAP_04" :update_paras="['PK','SUB_LABEL_TYPE']" />
      </v-row>
    </v-col>
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {

  },

  data: () => ({
    header: {
      GrdSearch: [],
      GrdMaster: [],
      GrdDetail: []
    },
    modelSearch: {
      LABEL_TYPE: null,
    },
    modelMaster: {
      PARTNER: null,
    },
    p_Pk: "",
    labal_type_cd: "",
  }),

  mounted() {
    this.onResize();
  },

  created() {
    this.initHeaderList();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.$vuetify.breakpoint.mdAndUp) {
        return this.windowHeight - 240;
      }
    },
    halfHeight() {
      return Math.ceil(this.limitHeight / 2 - 64);
    },
    halfHeight_2() {
      return Math.ceil((this.limitHeight / 2) - 48);
    },
  },

  watch: {},
  methods: {
    async onClick(pos) {
      switch (pos) {
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "searchM":
          this.$refs.grdPartner.loadData();
          break;
        case "searchD":
          this.$refs.grdMapping.loadData();
          break;
        case "grdSearchClick":
          this.labal_type_cd = await this.$refs.grdSearch.getSelectedRows()[0].CODE;
          this.onClick('searchM');
          this.onClick('searchD');
          break;
        case "grdMasterClick":
          break;
        case "saveMapping":
          await this.$refs.grdMapping.saveData();
          setTimeout(() => {
            this.onClick('searchM');
          }, 500);
          break;
        case "deleteMapping":
          this.$refs.grdMapping.onSetMarkedDelete(true);
          setTimeout(() => {
            this.onClick('searchM');
          }, 500);
          break;
      }
    },

    async onAddToMapping(e) {
      await this._dsoCall({
        type: "process",
        updpro: "LG_PRO_MEBS060_MAP",
        para: [this.labal_type_cd, e.data.PK]
      }, "update", false).then((res) => {
        if (res && res.length && res[0].PK) {
          let data = this.$refs.grdPartner.getDataSource();
          let datanew = data.filter(item => item.PK !== e.data.PK);
          this.$refs.grdPartner.setDataSource(datanew);
          this.onClick('searchD');
        }
      });
    },
    async initHeaderList() {
      this.header.GrdSearch = [ 
        { dataField: "CODE", caption: this.$t("label_type_code"), width: 120 }, 
        { dataField: "NAME", caption: this.$t("label_type_name"), width: 290 }
      ];
      this.header.GrdMaster = [
          { dataField: "PARTNER_ID", caption: this.$t("partner_id"), width: 150 },
          { dataField: "PARTNER_NAME", caption: this.$t("partner_name"), width: 370 }, 
          { dataField: "TAX_CODE", caption: this.$t("taxcode"), width: 150 },];
      this.header.GrdDetail = [
          { dataField: "PARTNER_ID", caption: this.$t("id_partner"), width: 150 },
          { dataField: "PARTNER_NAME", caption: this.$t("partner_name"), width: 370 },
          { dataField: "SHORT_NM", caption: this.$t("short_name"), width: 200 },
          { dataField: "TAX_CODE", caption: this.$t("taxcode"), width: 200, hidden:true },
          { dataField: "SUB_LABEL_TYPE", caption: this.$t("sub_label_type"), width: 200, allowEditing: true, },
      ];
    }
  }
}
</script>
