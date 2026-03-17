<template>
  <v-container fluid v-resize="onResize">
    <v-row>
      <v-col md="3">
        <BaseSelect
          :label="$t('company')"
          :lstData="company_list"
          v-model="selected_company"
          item-value="VAL"
          item-text="NAME"
        />
      </v-col>
      <v-col md="2">
        <BaseDatePicker :label="$t('form_date')" v-model="form_date" default />
      </v-col>
      <v-col md="2">
        <BaseDatePicker :label="$t('to_date')" v-model="form_to" default />
      </v-col>
      
      <v-col md="5" class="d-flex justify-end">
        <BaseButton icon_type="import_token" @onclick="InvoiceSign()" />
         <BaseButton
          btn_type="icon"
          icon_type="search"
          @onclick="onClickButton()"
        />
        <BaseButton btn_type="icon" icon_type="save"/>
        <BaseButton btn_type="icon" icon_type="reset"/>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <BaseGridView
          ref="gridview"
          :header="this.headerGrid"
          :autoresize="false"
          :setting="true"
          :height="limitHeight"
          :headertype="1"
          sel_procedure="EI_SEL_6095020_DATA"
          :filter_paras="[this.selected_company, this.form_date, this.form_to]"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},
  data: () => ({
    selected_company: null,
    company_list: [],
    form_date: "",
    form_to: "",
    headerGrid: [],
    txtXMl_T:""
  }),

  async created() {
    await this.getListCodes("company");
    this.onSetHeader();
  },

  watch: {},

  mounted() {},
// meo
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.69; //1366x768
      } else {
        return this.windowHeight * 0.82; //1920x18/080
      }
    },
  },
  methods: {
    InvoiceSign() {
      this.txtXMl_T =
        "<?xml version='1.0' encoding='UTF-8'?>" +
        "<Invoice xmlns='http://genuwinsolution.com/e-invoice' xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance'>" +
        "<Content id='ID1'>" +
        "<Inv>" +
        "<key>1943</key>" +
        "<Invoice1>" +
        "</Invoice1>" +
        "</Inv>" +
        "</Content>" +
        "</Invoice>";
      // if(txtPK.value!="")
      // {
      var v_bol = "1";
      $.ajax({
        url: "http://localhost:1080/issueXmlList",
        dataType: "json",
        method: "POST",
        data: {
          tei_company_pk: this.company_list,
          crt_by: this.user.ID,
          xml: this.txtXMl_T,
        },
        /*beforeSend: function () {
		             $("clientGrid3").html('');
		         },*/
        error: function (json, textStatus, errorThrown) {
          alert(" Error :" + errorThrown);
        },
        success: function (data) {
          //alert(data);
          //var xmlDoc = $.parseXML( data );
          //var xml = $( xmlDoc );
          //alert(xml.text());
          //var obj =$.parseJSON(xml.text());
          //alert(xml.text);
          if (window.DOMParser) {
            // code for modern browsers
            parser = new DOMParser();
            xmlDoc = parser.parseFromString(data, "text/xml");
          } else {
            // code for old IE browsers
            xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
            xmlDoc.async = false;
            xmlDoc.loadXML(data);
          }
          //alert(xmlDoc);
          //console.log(data);
          txtRAWDATA.value = data.RAWDATA;
          txtISSUER.value = data.IsSuer;
          txtISSUEBY.value = data.IssueBy;
          txtISSUETO.value = data.IssueTo;
          txtDN_NAME.value = data.DN_Name;
          txtDN_MST.value = data.DN_MST;
          txtNOTAFTER.value = data.NotAfter;
          txtNOTBEFORE.value = data.NotBefore;
          txtSerial_Number.value = data.SerialNumber;
          txtCanonicalizationMethod.value = ""; //data.Invoice.CKyDTu.Signature.SignedInfo.CanonicalizationMethod["@Algorithm"].replace(",", "");
          txtSignatureMethod.value = ""; //data.Invoice.CKyDTu.Signature.SignedInfo.SignatureMethod["@Algorithm"].replace(",", "");
          txtTransform.value = ""; //data.Invoice.CKyDTu.Signature.SignedInfo.Reference.Transforms.Transform["@Algorithm"].replace(",", "");
          txtDigestMethod.value = ""; //data.Invoice.CKyDTu.Signature.SignedInfo.Reference.DigestMethod["@Algorithm"].replace(",", "");
          txtDigestValue.value = ""; //data.Invoice.CKyDTu.Signature.SignedInfo.Reference.DigestValue.replace(",", "");
          txtModulus.value = ""; //data.Invoice.CKyDTu.Signature.KeyInfo.KeyValue.RSAKeyValue.Modulus.replace(",", "");
          txtExponent.value = ""; //data.Invoice.CKyDTu.Signature.KeyInfo.KeyValue.RSAKeyValue.Exponent;
          txtX509SubjectName.value = ""; //data.Invoice.CKyDTu.Signature.KeyInfo.X509Data.X509SubjectName;
          txtX509Certificate.value = ""; //data.Invoice.CKyDTu.Signature.KeyInfo.X509Data.X509Certificate;
          txtSignature.value = ""; //data.Invoice.CKyDTu.Signature["@xmlns"].replace(",", "");
          txtSignatureValue.value = data.RAWDATA; //data.Invoice.CKyDTu.Signature.SignatureValue;
          dso_process_data.Call();
        },
      });
    },
    onClickButton() {
      this.$refs.gridview.loadData();
    },
    onSetHeader() {
      this.headerGrid = [
        {
          field: "RN",
          title: this.$t("no"),
          alignment: "center",
          type:"text",
          width:80,
        },
        {
          field: "DN_NAME",
          title: this.$t("company_name"),
          alignment: "left",
          type:"text",
          width:250,
        },
        {
          field: "ISSUER",
          title: this.$t("issuer"),
          width:300,
          alignment: "left",
          type:"text",
        },
        {
          field: "SERIAL_NUMBER",
          title: this.$t("serial_number"),
          width:300,
          alignment: "left",
          type:"text",
        },
        {
          field: "ISSUEBY",
          title: this.$t("issue_by"),
          width:300,
          alignment: "left",
          type:"text",
        },
        {
          field: "ISSUEBYTO",
          title: this.$t("issueto"),
          alignment: "left",
          type:"text",
          width:100,
        },
        {
          field: "NOTAFTER",
          title: this.$t("not_after"),
          width:250,
          alignment: "left",
          type:"text",
        },
        {
          field: "NOTBEFORE",
          title: this.$t("not_before"),
          alignment: "left",
          type:"text",
          width:200,
        },
        {
          field: "EXPONENT",
          title: this.$t("exponent"),
          alignment: "left",
          type:"text",
          width:100,
        },
      ];
    },
    async getListCodes(pos) {
      switch (pos) {
        case "company":
          const dso_company_list = {
            type: "list",
            selpro: "EI_SEL_6095020_COMPANY",
            para: [this.user.PK],
          };
          this.company_list = await this._dsoCall(
            dso_company_list,
            "select",
            false
          );
          break;
      }
    },
  },
};
</script>
