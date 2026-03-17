<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row align="center" justify="space-between" no-gutters>
      <v-col md="12">
        <v-card class="pa-2 py-0 rounded" outlined tile>
          <v-row align="center" justify="space-between">
            <v-col md="2" class="pt-3">
              <BaseInput v-model="userName" :label="$t('User')" disabled />
            </v-col>
            <v-col md="2" class="pt-3">
              <BaseSelect
                outlined
                :label="$t('doc_type')"
                v-model="docType"
                :lstData="docTypes"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>

            <v-col md="1">
              <BaseDatePicker :label="$t('from_date')" v-model="fromDate" start />
            </v-col>
            <v-col md="1">
              <BaseDatePicker :label="$t('to_date')" v-model="toDate" today />
            </v-col>
            <v-col md="1">
              <BaseSelect
                outlined
                :label="$t('Sign State')"
                v-model="signState"
                :lstData="listSignState"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>

            <v-col md="5" class="pt-3">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search()" />
                <BaseButton
                  icon_type="view"
                  :btn_text="$t('view original')"
                  :disabled="isProcessing"
                  @onclick="onViewOriginal()"
                />
                <BaseButton
                  icon_type="view"
                  :btn_text="$t('view signed')"
                  :disabled="isProcessing"
                  @onclick="onViewSigned()"
                />
                <BaseButton
                  icon_type="filesign"
                  :btn_text="$t('signature')"
                  :disabled="isProcessing"
                  @onclick="onSignature()"
                />
              </v-row>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <v-row align="center" justify="space-between" class="pa-0">
      <v-col cols="12" class="pt-0">
        <BaseGridView
          ref="refGridTrans"
          :headertype="1"
          :header="headerGirdTrans"
          :height="limitHeight"
          :selectionmode="'checkbox'"
          :autocheckbox="false"
          :clickRowToCheckbox="true"
          sel_procedure="TSS_SEL_4520010_SIGN_TRANS_NC"
          :filter_paras="[
            this.user.THR_ABEMP_PK,
            docType,
            this.selectedCompany,
            this.lstBizPlace,
            this.fromDate,
            this.toDate,
            this.signState,
          ]"
        />

        <!-- need to drop pro TSS_SEL_4520010_SIGN_TRANS_NOCACHE -->
        <!-- @cellClick="openGridDialog" -->
      </v-col>
    </v-row>
    <GwLoading :visible="showLoading" />
    <ViewPDFDialog ref="refViewPDF" sFile />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    ViewPDFDialog: () => import("@/components/dialog/ViewPDFDialog"),
  },
  data: () => ({
    docType: "",
    docTypes: [],
    signDate: "",
    headerGirdTrans: [],
    userName: "",
    showLoading: false,
    companyList: [],
    selectedCompany: null,
    lstBizPlace: null,
    bizPlaceListS: [],
    fromDate: null,
    toDate: null,
    signState: "N",
    listSignState: [],
  }),
  async created() {
    // this.getCompanyList();
    const commoncode = await this._getCommonCode2(["ESJS0010", "ESJS0020"], this.user.TCO_COMPANY_PK);

    this.docTypes = commoncode[0];
    this.listSignState = commoncode[1];
    this.createHeader();
  },
  watch: {},
  mounted() {
    this.userName = this.user.USER_NAME;
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.7;
    },
  },
  methods: {
    createHeader() {
      this.headerGirdTrans = [
        {
          dataField: "TCO_COMPANY_PK",
          caption: this.$t("tco_company"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DOC_TYPE",
          caption: this.$t("doc_type"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.docTypes,
          },
          width: 200,
        },
        {
          dataField: "SIGNER_NAME",
          caption: this.$t("sign_name"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          width: 200,
        },
        {
          dataField: "NAME_IN_SIGN",
          caption: this.$t("name_in_sign"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          width: 200,
        },
        {
          dataField: "SIGN_SEQ",
          caption: this.$t("sign_seq"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          width: 100,
          alignment: "right",
        },
        {
          dataField: "SIGNATURE_POSITION",
          caption: this.$t("signature_position"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          width: 100,
          alignment: "right",
        },
        {
          dataField: "SIGNER_POSITION",
          caption: this.$t("signer_position"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          width: 250,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          width: 300,
        },
        {
          dataField: "SOURCE_FROM",
          caption: this.$t("source_from"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          width: 200,
        },
        {
          dataField: "SIGN_DATE",
          caption: this.$t("sign_date"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          alignment: "right",
          dataType: "date",
        },
        {
          dataField: "SIGN_YN",
          caption: this.$t("sign_invoice"),
          cellclassname: this.changeBackground,
          allowEditing: false,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.listSignState,
          },
        },

        // {
        //   dataField: 'POSITION_X',
        //   caption: this.$t('Position X'),
        //   cellclassname: this.changeBackground,
        //   allowEditing: false,
        //   alignment: 'right',
        // },
        // {
        //   dataField: 'POSITION_Y',
        //   caption: this.$t('Position Y'),
        //   cellclassname: this.changeBackground,
        //   allowEditing: false,
        //   alignment: 'right',
        // },
      ];
    },

    search() {
      this.$refs.refGridTrans.loadData();
    },

    changeBackground(row, columnfield, value, rowdata) {
      if (rowdata.SIGN_YN == "Y") {
        return "cellChanged4520010";
      }
      return this.cellClassStatus(rowdata);
    },

    onViewOriginal() {
      if (!this.$refs.refGridTrans.getSelectedRows()[0]) {
        return this.showNotification("danger", this.$t("Warning"), this.$t("Please select invoice"));
      }
      if (!this.$refs.refGridTrans.getSelectedRows()[0].PDF_ORGINAL) {
        return this.showNotification("danger", this.$t("Warning"), this.$t("Invoice original is empty"));
      }
      var base64String = this.$refs.refGridTrans.getSelectedRows()[0].PDF_ORGINAL;
      var myBlob = this.blobPdfFromBase64String(base64String);
      this.$refs.refViewPDF.urlPDF = window.URL.createObjectURL(myBlob);
      this.$refs.refViewPDF._fileNm = this.$refs.refGridTrans.getSelectedRows()[0].FILE_NM;
      this.$refs.refViewPDF.dialogIsShow = true;
    },
    onViewSigned() {
      if (!this.$refs.refGridTrans.getSelectedRows()[0]) {
        return this.showNotification("danger", this.$t("Warning"), this.$t("Please select invoice"));
      }
      if (!this.$refs.refGridTrans.getSelectedRows()[0].PDF_SIGNED) {
        return this.showNotification("danger", this.$t("Warning"), this.$t("Invoice did not sign"));
      }

      var base64String = this.$refs.refGridTrans.getSelectedRows()[0].PDF_SIGNED;
      var myBlob = this.blobPdfFromBase64String(base64String);
      this.$refs.refViewPDF.urlPDF = window.URL.createObjectURL(myBlob);
      this.$refs.refViewPDF._fileNm = this.$refs.refGridTrans.getSelectedRows()[0].FILE_NM;
      this.$refs.refViewPDF.dialogIsShow = true;
    },

    blobPdfFromBase64String(base64String) {
      const byteArray = Uint8Array.from(
        atob(base64String)
          .split("")
          .map((char) => char.charCodeAt(0))
      );
      return new Blob([byteArray], {
        type: "application/pdf",
      });
    },

    async onSignature() {
      this.showLoading = true;
      let arrNewData = [];

      for (let i = 0; i < this.$refs.refGridTrans.getSelectedRows().length; i++) {
        if (!this.$refs.refGridTrans.getSelectedRows()[i]) {
          this.showNotification("danger", this.$t("Warning"), this.$t("Please select invoice"));
          continue;
        }
        if (!this.$refs.refGridTrans.getSelectedRows()[i].PK) {
          this.showNotification("danger", this.$t("Warning"), this.$t("Please select invoice"));
          continue;
        }
        if (!this.$refs.refGridTrans.getSelectedRows()[i].PDF_ORGINAL) {
          this.showNotification("danger", this.$t("Warning"), this.$t("PDF is empty"));
          continue;
        }

        if (this.$refs.refGridTrans.getSelectedRows()[i].SIGN_YN == "Y") {
          this.showNotification("danger", this.$t("Warning"), this.$t("Invoice signed"));
          continue;
        }

        if (
          !this.$refs.refGridTrans.getSelectedRows()[i].POSITION_X ||
          !this.$refs.refGridTrans.getSelectedRows()[i].POSITION_Y
        ) {
          this.showNotification("danger", this.$t("Warning"), this.$t("Position invalid"));
          continue;
        }

        arrNewData = [
          ...arrNewData,
          {
            x_coordinate: this.$refs.refGridTrans.getSelectedRows()[i].POSITION_X,
            y_coordinate: this.$refs.refGridTrans.getSelectedRows()[i].POSITION_Y,
            signer_name:
              this.$refs.refGridTrans.getSelectedRows()[i].NAME_IN_SIGN ||
              this.$refs.refGridTrans.getSelectedRows()[i].SIGNER_NAME,
            pdf: this.$refs.refGridTrans.getSelectedRows()[i].PDF_ORGINAL,
            document_id: this.$refs.refGridTrans.getSelectedRows()[i].PK,
          },
        ];
      }

      if (arrNewData.length) {
        jQuery.support.cors = true;
        $.ajax({
          url: "http://localhost:1080/signpdf",
          dataType: "json",
          method: "POST",
          data: JSON.stringify({
            docs: arrNewData,
          }),
          error: this.onErrorissueXmlList,
          success: this.onSuccessissueXmlList,
        });
      }
      this.showLoading = false;
    },

    async onErrorissueXmlList(errorThrown) {
      alert(" Error :" + errorThrown);
    },

    async onSuccessissueXmlList(data) {
      if (!data.docs) {
        return this.showNotification("danger", this.$t("Error signpdf"), this.$t("Response data is missing"));
      }

      let totalError = 0;
      let totalSuccess = 0;

      for (let i = 0; i < data.docs.length; i++) {
        if (data.docs[i].message != "signed" && !data.docs[i].signedpdf) {
          totalError++;
          continue;
        }
        let res = await this.$axios.$post("/dso/apiproclob", {
          proc: "TSS_UPD_4520010_SIGN_TRANS",
          para: [data.docs[i].document_id, this.user.THR_ABEMP_PK, this.user.TCO_COMPANY_PK, data.docs[i].signedpdf],
        });

        if (res.data[0].STATUS == "OK") {
          totalSuccess++;
        } else {
          totalError++;
        }
      }
      this.search();
      this.showNotification(
        "success",
        this.$t("Status"),
        `Total success: ${totalSuccess} \n Total error: ${totalError}`
      );
    },

    // async getCompanyList() {
    //   const dso = {
    //     type: 'list',
    //     selpro: 'sys_sel_list_company',
    //     para: [this.user.PK],
    //   };
    //   const rows = await this._dsoCall(dso, "select", false);
    //   if (rows.length > 0) {
    //     this.companyList = rows;
    //   } else {
    //     this.companyList = [];
    //   }
    // },
    async onChangeCompany() {
      this.bizPlaceListS = [];
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_v2",
        para: [this.selectedCompany, this.user.PK],
      };
      this.bizPlaceListS = await this._dsoCall(dso_bizplace_list, "select", false, "acntStyle");
      if (this.bizPlaceListS.length > 0) {
        this.lstBizPlace = this.bizPlaceListS[0].PK;
      }
    },
  },
};
</script>

<style>
.cellChanged4520010 {
  background-color: #feffd7b5;
}
</style>
