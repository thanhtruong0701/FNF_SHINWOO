<template>
<DefaultLayout ref="masterLayout">
  <template v-slot:dashboard>
    <Col16Layout offset-lg="1">
      <BaseCardLabel :title="$t('today')">
        <template v-slot:append>
          <BaseDatePicker v-model="datadashboard.TODAY" default readonly>
          </BaseDatePicker>
        </template>
      </BaseCardLabel>
    </Col16Layout>
    <Col16Layout>
      <BaseCardLabel :title="$t('free')" :value="datadashboard.L_FREE" />
    </Col16Layout>
    <Col16Layout>
      <BaseCardLabel :title="$t('booking')" :value="datadashboard.L_BLOCK" />
    </Col16Layout>
    <Col16Layout>
      <BaseCardLabel :title="$t('using')" :value="datadashboard.L_USED" />
    </Col16Layout>
  </template>
  <template v-slot:masterFillter>
    <v-row>
      <v-spacer></v-spacer>
      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdLocation.loadData()" />
    </v-row>
    <v-row>
      <v-col cols="3" class="pt-0">
        <BaseSelect :label="$t('storage_type')" v-model="locatoinStorageType" :lstData="lstStorageType" item-text="NAME" item-value="CODE" />
      </v-col>
      <v-col cols="3" class="pt-0">
        <BaseSelect :label="$t('type')" v-model="locationTypeStatus" :lstData="locationType" item-text="NAME" item-value="CODE" :text-all="$t('all')" />
      </v-col>
      <v-col cols="3" class="pt-0">
        <BaseInput v-model="locationConsignor" :label="$t('consignor')" @keyPressEnter="$refs.grdLocation.loadData()" />
      </v-col>
      <v-col cols="3" class="pt-0">
        <BaseInput v-model="locatoinItemName" :label="$t('item_name')" @keyPressEnter="$refs.grdLocation.loadData()" />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="6" class="pt-0">
        <BaseInput v-model="locatoinStorageName" :label="$t('storage_name')" @keyPressEnter="$refs.grdLocation.loadData()" />
      </v-col>
      <v-col cols="4" class="pt-0">
        <BaseInput v-model="locatoinLocID" :label="$t('loc_id')" @keyPressEnter="$refs.grdLocation.loadData()" />
      </v-col>
      <v-col cols="2" class="pt-0">
        {{ $t('count') }} {{ rowCount  }}
      </v-col>
    </v-row>
  </template>
  <template v-slot:masterBody="{ DataLayout }">
    <DataGridView ref="grdLocation" :header="header1" sel_procedure="LG_SEL_CS80120_LOCATION_NOCACHE" :filter_paras="[ locatoinStorageType, locatoinStorageName, locatoinLocID, locatoinItemName, locationTypeStatus, locationConsignor ]" :per_height="80" @is_process="isProcessing = $event" @rowCount="onsetData" />
  </template>

</DefaultLayout>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";

export default {
  layout: "default",
  middleware: "user",
  props: ["PK"],
  components: {
    DefaultLayout,

    Col16Layout,
    Col26Layout,
    Col36Layout,
  },
  data: () => ({
    header1: [],
    layoutData: null,
    datadashboard: {
      TODAY: "",
      L_FREE: 0,
      L_BLOCK: 0,
      L_USED: 0
    },

    locationConsignor: null,
    locatoinStorageType: null,
    locationTypeStatus: null,
    locatoinItemName: null,
    locatoinStorageName: null,
    locatoinLocID: null,

    rowCount: 0,

    lstStorageType: [],
    locationType: [],

  }),
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  created() {
    this.bodyInnit();
  },
  mounted() {
    this.dashboardLoad();

  },
  watch: {

    pCompanyPK(value) {
      this.loadBizCenter();
    },
    "riMaster.TCO_COMPANY_PK"(val) {
      this.loadBizCenter2();
    },
    roCompany(val) {
      this.loadBizCenter3();
    },

  },
  methods: {
    async initHeader() {
      this.header1 = [
        { dataField: 'LOCATION_ID', caption: this.$t('location_id'), allowEditing: false, allowMerge: true, },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false, allowMerge: true, },
        { dataField: 'CONSIGNOR_NM', caption: this.$t('consignor'), allowEditing: false, allowMerge: true, },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, allowMerge: true, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, allowMerge: true, },
        { dataField: 'PALLET_NO', caption: this.$t('pallet_no'), allowEditing: false, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: 2 },
        { dataField: 'BARCODE_PK', caption: this.$t('BARCODE_PK'), allowEditing: false, visible: false, },
        { dataField: 'LOCATION_PK', caption: this.$t('location_pk'), allowEditing: false, visible: false, }, 
      ]
    },
    async bodyInnit() {
      this.isProcessing = true;
      let lstCommoncode = await this._getCommonCode2(
        ["CS0024", "LGIN0220"],
        this.user.TCO_COMPANY_PK
      );
      this.locationType = lstCommoncode[0];
      this.lstStorageType = lstCommoncode[1];
      this.initHeader()
    },

    callBackData(obj) {
      if (obj == 1) {
        this.searchMain();
      }
    },

    async loadBizCenter() {
      this.isProcessing = true;
      let param = [this.pCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;

      this.lstBiz.unshift({ PK: "", TEXT: this.$t("all") });
    },

    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS80120_1",

        para: [this.datadashboard.TODAY],
        elname: [
          "_rowstatus",
          "L_FREE",
          "L_BLOCK",
          "L_USED",
        ],
        data: this.datadashboard,
      };
      //"update"
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.datadashboard.L_FREE = row.L_FREE;
        this.datadashboard.L_BLOCK = row.L_BLOCK;
        this.datadashboard.L_USED = row.L_USED;
      }
    },

    onsetData(c) {
      this.rowCount = c;
      this.dashboardLoad()
    },

  },
};
</script>
