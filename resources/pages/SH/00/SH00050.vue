<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense="" align="center" justify="space-between">
        <v-col lg="3" cols="12">
          <BaseSelect :label="$t('company')" :lstData="companyList" v-model="selectedCompany" item-value="PK" item-text="TEXT" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseInput :label="$t('customer')" v-model="customerDisplay" @dblClick="$refs.partnerDialog.dialogIsShow = true" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseSelect :label="$t('plant')" :lstData="plantList" v-model="selectedPlant" item-value="PK" item-text="LOC_NM" />
        </v-col>
        <v-col lg="3" cols="12">
          <div class="d-flex align-center justify-end">
            <span class="error--text">{{ totalRows }} {{ $t('items') }}</span>
            <v-spacer></v-spacer>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
            <!-- <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('export')" @onclick="onPrint" /> -->
          </div>
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="Single" 
            ref="dataGrid" 
            :max_height="limitHeight" 
            sel_procedure="SP_SEL_SH00050" 
            :filter_paras="[customerPK, selectedPlant]" 
            :header="headers"
            @rowCount="totalRows = $event"
          />
        </v-col>
      </v-row>
    </v-container>
    <PartnerDialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog")
  },

  data:()=>({
    companyList: [],
    selectedCompany: "",
    customerPK: "",
    customerDisplay: "",
    plantList: [],
    selectedPlant: "",
    totalRows: 0
  }),

  async created() {
    await this.getDataList()
  },

  computed: {
    limitHeight() {
      return Math.floor((this.formContainerHeight*90)/100)
    },
    headers() {
      return [
        {
          dataField: "ITEM_NAME",
          caption: this.$t("product"),
          allowEditing: false
        },
        {
          dataField: "SPEC",
          caption: this.$t("size"),
          allowEditing: false
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          allowEditing: false
        },
        {
          caption: this.$t("pink_ink_type"),
          columns: [
            {
              caption: this.$t("print_desc"),
              dataField: "CAP_PRINT_COL_DESC",
              allowEditing: false
            },
            {
              caption: this.$t("print_type"),
              dataField: "CAP_PRINT_TYPE",
              allowEditing: false
            }
          ]
        },
        {
          caption: this.$t("print_character"),
          columns: [
            {
              caption: this.$t("cap_char"),
              dataField: "CAP_CHAR",
              allowEditing: false
            },
            {
              caption: this.$t("body_char"),
              dataField: "BODY_CHAR",
              allowEditing: false
            }
          ]
        },
        {
          dataField: "PLANT",
          caption: this.$t("plant"),
          allowEditing: false
        }
      ]
    }
  },

  methods: {
    async getDataList() {
      this.companyList = await this._getCompany();
      /* const dso = { type: "list", selpro: "lg_sel_tco_busplace_factory", para: ["", "F1,F2"] };
      const result = await this._dsoCall(dso, "select"); */
      this.plantList = [...await this._getDataList("SP_SEL_SH20160_PLANT_LST")]; //this.plantList = result ? [...result] : [];
    },

    handleReturnedPartner(data) {
      this.customerPK = data.PK;
      this.customerDisplay = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
    },

    search() {
      this.$refs.dataGrid.loadData();
    },

    async onPrint() {

    }
  }
}
</script>