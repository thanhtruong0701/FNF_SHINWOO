<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-dialog id="location-free-checl" max-width="1300" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("free_location_check") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-row>
            <v-col cols="2" class="pt-2">
              <BaseSelect :label="$t('storage_type')" v-model="locatoinStorageType" :lstData="lstStorageType" item-text="NAME" item-value="CODE" readonly />
            </v-col>
            <v-col cols="2" class="pt-2">
              <BaseSelect :label="$t('type')" v-model="locationFilterPK" :lstData="locationFilter" item-text="NAME" item-value="CODE" readonly />
            </v-col>
            <v-col cols="5" class="pt-2">
              <BaseInput v-model="locatoinLocID" :label="$t('location_id')" @keyPressEnter="onSearch()" />
            </v-col>
            <v-col cols="1">
              <v-row justify="begin" class="mr-1">
                <BaseButton icon_type="down" :btn_text="$t('get_text')" @onclick="onGetText()" />
              </v-row>
            </v-col>
            <v-col md="1" class="pt-2" align="center">
              <i style="color:red; ">{{ $t('rows') }} : {{ this.returnRows }} </i>
            </v-col>
            <v-col cols="1">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" />
              </v-row>
            </v-col>
          </v-row>

          <v-row style="margin-top: 20px">
            <v-col>
              <DataGridView ref="grdLocation" :header="headerLocation" sel_procedure="CW_SEL_CS30010_POP07_01_NOCACHE" :filter_paras="[locatoinStorageType, locationFilterPK, locatoinLocID, locationPartnerPK]" :max_height="600" @is_process="isProcessing = $event" @setDataSource="onAfterLoad" />
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>

  <alert-dialog ref="alertDialog"></alert-dialog>
</div>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import AlertDialog from '@/components/dialog/AlertDialog'
export default {
  name: 'free-item-dialog',
  components: {
    CellGridTextField,
    AlertDialog
  },
  data: () => ({
    headerLocation: [],
    dialogIsShow: false,
    returnRows: 0,
    locatoinStorageType: null,
    locatoinStorageName: null,
    locatoinLocID: null,
    locationFilterPK: null,
    locationPartnerPK: null,

    lstStorageType: [],
    locationFilter: []
  }),
  watch: {
    dialogIsShow(val) {
      if (val === false) {
        this.$emit('onCloseDialog')
      } else {

      }
    },
  },
  mounted() {
    this.bodyInnit();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeightGrd1() {
      return 600
    },
    limitHeightGrd2() {
      return 600
    },
  },
  created() {
    this.initHeader()
  },
  methods: {
    initHeader() {
      this.headerLocation = [
      	{ dataField: 'LOCATION_SEQ', caption: this.$t('location_seq'), allowEditing: false, },
      	{ dataField: 'LOCATION_ID', caption: this.$t('location_id'), allowEditing: false, },
      	{ dataField: 'STATUS', caption: this.$t('status'), allowEditing: false, },
      	{ dataField: 'STORAGE_TYPE_NM', caption: this.$t('storage_type_nm'), allowEditing: false, },
      	{ dataField: 'STRG_ID', caption: this.$t('strg_id'), allowEditing: false, },
      	{ dataField: 'STRG_NAME', caption: this.$t('strg_name'), allowEditing: false, },
      	{ dataField: 'STORAGE_TYPE', caption: this.$t('storage_type'), allowEditing: false, },
      	{ dataField: 'STOCK_QTY', caption: this.$t('stock_qty'), allowEditing: false, formatFloat: 0, },
      	{ dataField: 'BOOK_QTY', caption: this.$t('book_qty'), allowEditing: false, formatFloat: 0, },
      	{ dataField: 'INCOMING_PLAN_DATE', caption: this.$t('incoming_plan_date'), allowEditing: false, },
      	{ dataField: 'TLG_IN_STORAGE_PK', caption: this.$t('tlg_in_storage_pk'), allowEditing: false, visible: false, },
      	{ dataField: 'LOCATION_PK', caption: this.$t('location_pk'), allowEditing: false, visible: false, },
      ]
    },
    onAfterLoad() {
      this.returnRows = this.$refs.grdLocation.getDataSource().length;
    },

    async bodyInnit() {
      this.isProcessing = true;

      let lstCommoncode = await this._getCommonCode2(
        ["LGIN0220", "CS0024"],
        this.user.TCO_COMPANY_PK
      );
      this.lstStorageType = lstCommoncode[0];
      this.locationFilter = lstCommoncode[1];

    },
    onGetText() {
      this.callBackData();
    },
    onSearch() {
      if (!this._hasValue(this.locatoinLocID)) {
        this.$refs.alertDialog.showAlert("warning", "warning", "pls_input_location_id");
        return;
      }
      this.$refs.grdLocation.loadData();
    },
    onClickButton(obj) {

    },

    hasValueContain(value) {
      if (!this._hasValue(value)) {
        return "";
      }
      return value;
    },
    callBackData() {
      this.$emit("callBackData", this.locatoinLocID);
      this.dialogIsShow = false;
    },

  }
}
</script>
