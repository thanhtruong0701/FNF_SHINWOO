<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense align="center" justify="space-between">
        <v-col lg="4" cols="12">
          <BaseInput readonly :label="$t('partner')" v-model="searchPartner.display" @dblClick="$refs.partnerDialog.dialogIsShow = true" />
        </v-col>
        <v-col lg="4" cols="12">
          <div class="d-flex align-center w-100">
            <BaseDatePicker class="w-100" start :label="$t('from_date')" v-model="fromDate" />
            <div class="mx-2"></div>
            <BaseDatePicker class="w-100" default :label="$t('to_date')" v-model="toDate" />
          </div>
        </v-col>
        <v-col lg="3" cols="12">
          <BaseSelect :label="$t('mail_type')" v-model="selectedMailType" :lstData="mailTypeList" item-text="text" item-value="value" :text_all="$t('all')" />
        </v-col>
        <v-col lg="1" cols="12">
          <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="Single" 
            ref="dataGrid" 
            :max_height="gridHeight"
            :header="headers"
            sel_procedure="CW_SEL_CS80181_NOCACHE"
            :filter_paras="[ searchPartner.PK, fromDate, toDate, selectedMailType ]"
            @cellClick="onCellClick"
          />
          <!-- @onCellPrepared="onCellPrepared" -->
        </v-col>
      </v-row>
    </v-container>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "detault",
  middleware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },

  data:()=>({
    searchPartner: {
      PK: "",
      display: ""
    },
    fromDate: "",
    toDate: "",
    selectedMailType: ""
  }),
  
  computed: {
    mailTypeList() {
      return [
        { value: "10", text: this.$t('daily_stock') },
        { value: "20", text: this.$t('billing') }        
      ]
    },
    dataGridRefs() {
      return this.$refs.dataGrid;
    },
    gridHeight() {
      return Math.floor((this.formContainerHeight*90)/100);
    },
    headers() {
      return [
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("partner"),
          allowEditing: false
        },
        {
          dataField: "SUBJECT",
          caption: this.$t("subject"),
          allowEditing: false,
          width: "200"
        },
        /* {
          dataField: "BODY",
          caption: this.$t("body"),
          allowEditing: false,
          width: "200"
        },
        {
          dataField: "BODY_B",
          caption: this.$t("body_b"),
          allowEditing: false,
          width: "200"
        }, */
        {
          dataField: "SEND_FROM",
          caption: this.$t("send_from"),
          allowEditing: false
        },
        {
          dataField: "SEND_TO",
          caption: this.$t("send_to"),
          allowEditing: false
        },
        {
          dataField: "SUCCESS_YN",
          caption: this.$t("success"),
          allowEditing: false,
          dataType: "checkbox"
        },
        {
          dataField: "SEND_DT",
          caption: this.$t("send_dt"),
          allowEditing: false,
        },
        {
          dataField: "READ_TIME",
          caption: this.$t("read_time"),
          allowEditing: false
        },
        {
          dataField: "READ_IP",
          caption: this.$t("read_ip"),
          allowEditing: false
        },
        {
          dataField: "ATTACH1",
          caption: this.$t("attach_1"),
          allowEditing: false,
          width: "200"
        },
        {
          dataField: "ATTACH2",
          caption: this.$t("attach_2"),
          allowEditing: false,
          width: "200"
        },
        {
          dataField: "ATTACH3",
          caption: this.$t("attach_3"),
          allowEditing: false,
          width: "200"
        }
      ]
    }
  },

  methods: {
    handleReturnedPartner({ PK, PARTNER_ID, PARTNER_NAME }) {
      this.searchPartner.PK = PK;
      this.searchPartner.display = `${PARTNER_ID} - ${PARTNER_NAME}`;
    },

    search() {
      this.dataGridRefs.loadData();
    },

    onCellClick({ data, rowType, column }) {
      if(rowType === "data") {
        if(column.name === "ATTACH1" && data.ATTACH1) {
          window.open(data.ATTACH1, "_blank")
        } else if(column.name === "ATTACH2" && data.ATTACH2) {
          window.open(data.ATTACH2, "_blank")
        } else if(column.name === "ATTACH3" && data.ATTACH3) {
          window.open(data.ATTACH3, "_blank")
        }
      }
    },

    /* onCellPrepared({ cellElement, column, data, displayValue, rowType, text, value }) {
      if(rowType === "data" && column.dataField === "BODY_B") {
        if(data.BODY_B) {
          const buffer = this._arrayBufferToBase64(data.BODY_B.data)
          const bufferString = decodeURIComponent(escape(window.atob(buffer)));
          var strippedHtml = this.convertToPlain(bufferString);
          cellElement.innerHTML = strippedHtml
        }
      }
    }, */

    convertToPlain(html) {
      // Create a new div element
      var tempDivElement = document.createElement("div");
      // Set the HTML content with the given value
      tempDivElement.innerHTML = html;
      // Retrieve the text property of the element 
      return tempDivElement.textContent || tempDivElement.innerText || "";
    }
  }
}
</script>